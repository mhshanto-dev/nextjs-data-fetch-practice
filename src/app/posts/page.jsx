

const getPosts = async() =>{
    try{
        const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    return await res.json();
    }  
    catch (error) {
       throw new Error ("Failed to fetch posts")
    }
}
// const getPosts = async() =>{
//     const res = await fetch("https://jsonplaceholder.typicode.com/posts");
//     return await res.json();
// }

const PostsPage = async () => {

        // const res = await fetch("https://jsonplaceholder.typicode.com/posts");
        // const posts = await res.json();

        const posts = await getPosts();

    return (
        <div>
            <h2>Posts {posts.length}</h2>
            <ul>
                {posts.map((post) => (
                    <li key={post.id}>
                        <p>Id: {post.id}</p>
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>
                        <p>Author: {post.userId}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default PostsPage;