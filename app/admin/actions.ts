"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createProduct, deleteProduct, reorderProducts, setPublished, uniqueSlug, updateProduct } from "@/lib/products";
import { CATEGORIES, slugify, type ActionState, type ProductInput } from "@/lib/types";

async function requireUser() {
 const supabase=await createClient(); if(!supabase)return {error:"Supabase is not configured."};
 const {data:{user}}=await supabase.auth.getUser(); if(!user)return {error:"You are not signed in. Please sign in again."};
 return {supabase};
}
function revalidateCatalogue(){revalidatePath("/");revalidatePath("/products");revalidatePath("/admin");revalidatePath("/products/[slug]","page");}
function readInput(formData:FormData):ProductInput{
 const requested=String(formData.get("category")??"");
 const rawStock=String(formData.get("stockQuantity")??"").trim();
 const stockQuantity=rawStock===""?null:Number(rawStock);
 const rawAvailability=String(formData.get("availabilityStatus")??"ask");
 const availabilityStatus=["in_stock","out_of_stock","made_to_order","ask"].includes(rawAvailability)?rawAvailability:"ask";
 return {name:String(formData.get("name")??"").trim(),price:String(formData.get("price")??"").trim(),unit:String(formData.get("unit")??"").trim(),description:String(formData.get("description")??"").trim(),imageUrl:String(formData.get("imageUrl")??"").trim(),category:(CATEGORIES as readonly string[]).includes(requested)?requested:"",published:formData.get("published")==="on"||formData.get("published")==="true",stockQuantity,width:String(formData.get("width")??"").trim(),length:String(formData.get("length")??"").trim(),color:String(formData.get("color")??"").trim(),minimumOrder:String(formData.get("minimumOrder")??"").trim(),availabilityStatus:availabilityStatus as ProductInput["availabilityStatus"]};
}
function validate(input:ProductInput):string|null{
 if(!input.name)return "Product name is required.";if(input.name.length>120)return "Product name is too long (120 characters maximum).";if(!input.price)return "Price is required.";if(!input.imageUrl)return "Please upload a product image.";if(!(CATEGORIES as readonly string[]).includes(input.category))return "Choose Name Rope, Name Tape or Plain Tape.";if(input.stockQuantity!==null&&(!Number.isInteger(input.stockQuantity)||input.stockQuantity<0))return "Stock quantity must be a whole number of zero or more.";return null;
}
export async function createProductAction(_prev:ActionState,formData:FormData):Promise<ActionState>{
 const auth=await requireUser();if("error"in auth)return{error:auth.error};const input=readInput(formData);const problem=validate(input);if(problem)return{error:problem};const slug=await uniqueSlug(slugify(input.name)||"product");const{error}=await createProduct(input,slug);if(error)return{error:`Could not save: ${error}`};revalidateCatalogue();return{success:`“${input.name}” was added to the catalogue.`};
}
export async function updateProductAction(_prev:ActionState,formData:FormData):Promise<ActionState>{
 const auth=await requireUser();if("error"in auth)return{error:auth.error};const id=String(formData.get("id")??"");if(!id)return{error:"Missing product id."};const input=readInput(formData);const problem=validate(input);if(problem)return{error:problem};const slug=await uniqueSlug(slugify(input.name)||"product",id);const{error}=await updateProduct(id,input,slug);if(error)return{error:`Could not save: ${error}`};revalidateCatalogue();return{success:`“${input.name}” was updated.`};
}
export async function deleteProductAction(_prev:ActionState,formData:FormData):Promise<ActionState>{
 const auth=await requireUser();if("error"in auth)return{error:auth.error};const id=String(formData.get("id")??"");const name=String(formData.get("name")??"this product");if(!id)return{error:"Missing product id."};const{error}=await deleteProduct(id);if(error)return{error:`Could not delete: ${error}`};revalidateCatalogue();return{success:`“${name}” was deleted.`};
}
export async function togglePublishedAction(_prev:ActionState,formData:FormData):Promise<ActionState>{
 const auth=await requireUser();if("error"in auth)return{error:auth.error};const id=String(formData.get("id")??"");const next=String(formData.get("published")??"")==="true";if(!id)return{error:"Missing product id."};const{error}=await setPublished(id,next);if(error)return{error:`Could not update: ${error}`};revalidateCatalogue();return{success:next?"Product is now visible on the site.":"Product is now hidden."};
}
export async function moveProductAction(_prev:ActionState,formData:FormData):Promise<ActionState>{
 const auth=await requireUser();if("error"in auth)return{error:auth.error};const id=String(formData.get("id")??"");const direction=String(formData.get("direction")??"");const orderedIds=String(formData.get("orderedIds")??"").split(",").map(s=>s.trim()).filter(Boolean);if(!id||orderedIds.length===0)return{error:"Missing product order."};const index=orderedIds.indexOf(id);if(index===-1)return{error:"Product not found in the current order."};const target=direction==="up"?index-1:index+1;if(target<0||target>=orderedIds.length)return{};const next=[...orderedIds];[next[index],next[target]]=[next[target],next[index]];const{error}=await reorderProducts(next);if(error)return{error:`Could not reorder: ${error}`};revalidateCatalogue();return{success:"Order updated."};
}
export async function signOutAction(){const supabase=await createClient();if(supabase)await supabase.auth.signOut();redirect("/admin/login");}
