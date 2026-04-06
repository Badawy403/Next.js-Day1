import Link from "next/link";


export default function Home() {

  const blogs = [
    {
      id: 1,
      title: "First Blog Post",
      content: "This is the content of the first blog post.",
    },
    {
      id: 2,
      title: "Second Blog Post",
      content: "This is the content of the second blog post.",
    },
    {
      id: 3,
      title: "Third Blog Post",
      content: "This is the content of the third blog post.",
    },
  ];


  return (
    <>
      <div className="container mt-5 text-center">
        <h1 className="text-primary">Home Page</h1>
        <div className="row">
          {blogs.map((blog) => (
            <div className="col-md-4" key={blog.id}>
              <div className="card mb-4">
                <div className="card-body">
                  <h5 className="card-title">{blog.title}</h5>
                  <p className="card-text">{blog.content}</p>
                  <Link href={`/${blog.id}`}>
                    <button className="btn btn-primary">open</button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
