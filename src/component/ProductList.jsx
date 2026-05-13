import useFetch from "../hooks/useFetch";

const ProductList = () => {
  const { data, loading, error } = useFetch(
    "https://api.escuelajs.co/api/v1/products"
  );

  if (loading) return <h2 class="flex justify-center items-center m-80 font-bold">Loading...</h2>;
  if (error) return <h2 class="flex justify-center items-center m-80 font-bold">{error}</h2>;

  return (
   
    <div class="grid grid-cols-4 gap-4 align-center" >
          
      {data.slice(0, 9).map((item) => (
        <div key={item.id} style={{ border: "1px solid #ccc", padding: "10px" }}>
          <img src={item.images[0]} alt={item.title} width="100%" />
          <h4>{item.title}</h4>
        </div>
      ))}
    </div>
   
  );
};

export default ProductList;

