import axios from "axios"
import { fetchAPI } from "./lib/graphql";
import { useEffect, useState } from "react";

const GET_POSTS = `
  query GetPosts {
    posts {
      nodes {
        id
        title
        slug
        date
        excerpt
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
      }
    }
  }
`;

export function WPPosts() {
    const [data, setData] = useState(null);

    useEffect(() => {
        fetchAPI(GET_POSTS).then(setData);
    }, [])


    console.log(data);

    return (
        <div className="p-8">
            <ul className="grid grid-cols-3 gap-6">
                {data?.posts?.nodes?.map(post => (
                    <li key={post.id} className="relative bg-black/20 shadow-2xl backdrop-blur-2xl rounded-lg overflow-hidden
                    cursor-pointer hover:scale-105 transition-transform duration-200">
                        {post.featuredImage?.node?.sourceUrl && (
                            <img
                                src={post.featuredImage.node.sourceUrl}
                                alt={post.featuredImage.node.altText || "Featured Image"}
                                className="absolute inset-0 rounded-lg h-full w-full z-1
                                hover:scale-105 transition-transform duration-200 object-cover"
                            />
                        )}
                        <div className="relative z-10 mt-20 backdrop-blur-sm p-4">
                            <h2 className="text-white font-bold mb-2">{post.title}</h2>
                            <p className="text-white text-sm">{post.excerpt}</p>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    )
}
