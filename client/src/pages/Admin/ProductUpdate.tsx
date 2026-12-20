import type { ProductFormInputs } from "@/schema/product";
import ProductForm from "../../components/admin/ProductForm";
import { useGetProductByIdQuery, useUpdateProductMutation } from "@/stores/slices/productApi";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useEffect } from "react";

function ProductUpdate() {
  const navigate = useNavigate()
  const [updateProductMutation, {isLoading : isUpdating}] = useUpdateProductMutation()
  const {id} = useParams();
  const {data : initialData, isLoading, isError} = useGetProductByIdQuery(id as string)

  useEffect(()=>{
    if(isError){
        navigate("/admin")
    }
  },[isError])
  
  const onSubmit = async( data : ProductFormInputs)=>{
    try {
      const formData = new FormData();

      formData.append("name", data.name);
      formData.append("description", data.description);
      formData.append("price", String(data.price));
      formData.append("instock_count", String(data.instock_count));
      formData.append("category", data.category);
      formData.append("is_new_arrival", String(data.is_new_arrival));
      formData.append("is_feature", String(data.is_feature));
      formData.append("rating_count", String(data.rating_count));

      // arrays
      data.colors.forEach(c => formData.append("colors", c));
      data.sizes.forEach(s => formData.append("sizes", s));

      // spreate existing images and images
      const existingImages = data.images.filter(img => !img.file && img.url && img.public_alt)
      const newImages = data.images.filter(img => img.file)

      formData.append("existingImages", JSON.stringify(existingImages));

      newImages.forEach(img =>{
        if(img.file){
          formData.append("images", img.file as File)
        }
      })

      await updateProductMutation({id : id!, formData}).unwrap()
      toast.success("Product Update Successful");
      navigate("/admin/product-management");
    } catch (error : any) {
       console.log("Update Product Error:", error);
      console.log("Error Data:", error?.data);

      toast.error(
        error?.data?.message || "Failed to update product"
      );
    }
  }
  
  return (
    <div className="mx-auto max-w-5xl w-full">
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:p-8">
        <ProductForm onSubmit={onSubmit} isLoading={isLoading} initialData={initialData} isUpdating={isUpdating}/>
      </div>
    </div>
  )
}

export default ProductUpdate