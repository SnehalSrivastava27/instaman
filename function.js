const get_followers=async (username)=>{
    try{
        const response = await fetch (`https://www.instagram.com/api/v1/users/web_profile_info/?username=${username}`,{
            method: 'GET',
            headers:{
                "x-ig-app-id":"936619743392459", // a script to mimic instagram web view, need to change when it is internally changed
                "User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
                "Accept-Language":"en-US,en;q=0.9",
                "X-Requested-With":"XMLHttpRequest",
                "Referer": `https://www.instagram.com/${username}/`
            }
        });
        if(!response.ok)
        {
            console.log(response);
        }
        else
        {
            const data = await response.json();
            const follower_count=data.data.user.edge_followed_by.count;
            console.log(follower_count);
            return follower_count;
        }
    }
    catch(e){
        console.log(e)
        throw e;
    }
}

const get_following=async (username)=>{
       try{
        const response = await fetch (`https://www.instagram.com/api/v1/users/web_profile_info/?username=${username}`,{
            method: 'GET',
            headers:{
                "x-ig-app-id":"936619743392459", // a script to mimic instagram web view, need to change when it is internally changed
                "User-Agent":"Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
                "Accept-Language":"en-US,en;q=0.9",
                "X-Requested-With":"XMLHttpRequest",
                "Referer": `https://www.instagram.com/${username}/`
            }
        });
        if(!response.ok)
        {
            console.log(response);
        }
        else{
            const data=await response.json();
            const following_count=data.data.user.edge_follow.count;
            console.log(following_count);
            return following_count;
        }
}
    catch(e)
    {
        console.log(e);
    }
}

module.exports={
    get_followers,
    get_following
};