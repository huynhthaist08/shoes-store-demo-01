1. Frontend <-> Backend giao tiếp như thế nào:
   User click button
   ↓
   React gửi HTTP request
   ↓
   Backend API
   ↓
   Database
   ↓
   Backend trả JSON
   ↓
   React render UI

2. Fetch API bằng JS thuần

const [posts,setPosts] = useState([]);

useEffect(()=>{

fetch("https://jsonplaceholder.typicode.com/posts")
.then(res => res.json())
.then(data => setPosts(data))

},[])

3. Async Await (code chuẩn hơn)

4. Loading + Error handling

- Project thật luôn cần: loading, error, data

5. POST request (tạo dữ liệu)

6. PUT / PATCH (update)

7. DELETE

8. Axios (dev dùng nhiều hơn fetch)

9. Tách API service (chuẩn project)

10. Authorization header (JWT)

11. Axios interceptor (advanced)

12. TanStack Query (React Query)

13. Query params

14. Pagination

15. Full request lifecycle
    React UI
    ↓
    Service (axios)
    ↓
    Backend API
    ↓
    Controller
    ↓
    Database
    ↓
    JSON response
    ↓
    React render

16. Project structure chuẩn frontend
    src
    |-- api
    |-- services
    |-- hooks
    |-- pages
    |-- components
    |-- utils

# Ví dụ flow thực tế

User click "Load posts"
↓
React component
↓
postService.getPosts()
↓
Axios request
↓
Backend API
↓
JSON response
↓
setState
↓
render UI

# Các thư viện sử dụng

1. Axios -> Xử lý API
2. React Router DOM -> Routing
