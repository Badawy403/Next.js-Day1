import Link from "next/link";

const index = () => {
  return (
    <div className="container mt-5">
      <h1 className="text-primary">Profile Page</h1>
      <div>
        <p className="text-secondary">Name: mohamed badawy</p>
        <p className="text-secondary">Email: mohamed.badawy@gmail.com</p>
      </div>
      <Link href="/profile/update">
        <button className="btn btn-primary">Update Profile</button>
      </Link>

    </div>
  );
};

export default index;
