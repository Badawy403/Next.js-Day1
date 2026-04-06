import { useRouter } from "next/router";

const index = () => {
    const route  = useRouter();
  const ID = route.query.blogID;
  const reviewID = route.query.reviewID;

  return (
    <div className="container mt-5 text-center">
      <h1 className="text-success">Blog Details Page</h1>
      <h1>the blog id is : {ID}</h1>
      <h2>the review id is : {reviewID}</h2>
    </div>
  );
}

export default index
