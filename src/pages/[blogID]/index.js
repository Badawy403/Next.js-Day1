import Link from "next/link";
import { useRouter } from "next/router";

const index = () => {
    const route  = useRouter();
    const ID = route.query.blogID;
  return (
    <div className="container mt-5">
      <h1 className="text-primary">Blog Details Page</h1>
      <h1>the blog id is : {ID}</h1>
      <Link href={`/${ID}/1`}>
        <button className="btn btn-primary">View Review</button>
      </Link>
    </div>
  );
}

export default index
