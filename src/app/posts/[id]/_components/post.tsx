import { PostProps } from "../../page";

export async function PostInfo({ id }: { id: string }) {
  await new Promise((resolve) => setTimeout(resolve, 4000));

  const response = await fetch(`https://dummyjson.com/posts/${id}`);
  const data: PostProps = await response.json();

  return (
    <div className="flex flex-col gap-4 mx-2 mt-2">
      <div className="bg-gray-200 p-4 rounded-md">
        <h2 className="font-bold">{data.title}</h2>
        <p>{data.body}</p>
      </div>
    </div>
  );
}
