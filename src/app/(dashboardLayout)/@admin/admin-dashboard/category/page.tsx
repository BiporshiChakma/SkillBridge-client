import CategoriesPage from "@/components/categories";
import CreateCategoryPage from "@/components/catetory";

export default async function CategoryPage() {

  return (
    <div className="space-y-6 p-6">
      <CreateCategoryPage/>
      {/* <CategoryPage/> */}
      <CategoriesPage/>
    

    </div>
  );
}