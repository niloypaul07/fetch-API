const loadData=()=>{
fetch('https://jsonplaceholder.typicode.com/todos/1')
.then((req)=>req.json())
.then((data)=>console.log(data));
};


// const loadPost= ()=>{
//     const url= 'https://jsonplaceholder.typicode.com/posts';
//     fetch(url)
//     .then((req)=>req.json())
//     .then ((json)=>display(json));
// };

// const display= (posts)=>{
//     posts.forEach((post)=>{
//         console.log(post);
//     });
// }