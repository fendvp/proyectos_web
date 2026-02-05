const search1 = document.querySelector("#search1");
const search2 = document.querySelector("#search2");
const searchBtn1 = document.querySelector(".searchBtn1");
const searchBtn2 = document.querySelector(".searchBtn2");


searchBtn1.addEventListener("click",(e)=>{
    const value = search1.value;
    console.log(value);
})




// Authorization token that must have been created previously. See : https://developer.spotify.com/documentation/web-api/concepts/authorization
const token = 'undefined';
async function fetchWebApi(endpoint, method, body) {
  const res = await fetch(`https://api.spotify.com/${endpoint}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    method,
    body:JSON.stringify(body)
  });
  return await res.json();
}

async function getTopTracks(){
  // Endpoint reference : https://developer.spotify.com/documentation/web-api/reference/get-users-top-artists-and-tracks
  return (await fetchWebApi(
    'v1/me/top/tracks?time_range=long_term&limit=5', 'GET'
  )).items;
}

const topTracks = await getTopTracks();
console.log(
  topTracks?.map(
    ({name, artists}) =>
      `${name} by ${artists.map(artist => artist.name).join(', ')}`
  )
);


























// const getBand = (value, btn) =>{
//     btn.addEventListener("click",(e)=>{
        
//     })

// }









// searchBtn.forEach((btn, i) =>{
//     btn.addEventListener("click", (e)=>{
//         const searchData = []; 
//         searchData[i] = search[i].value;
//         console.log(searchData[0])
//         console.log(searchData[1])

//     })
// })