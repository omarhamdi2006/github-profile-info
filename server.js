import process from 'process'

const userArgs = process.argv.slice(2)
const username = userArgs[0]


async function fetchGitHubUserInfo(username) {
    try{
    const githubAPIURL = `https://api.github.com/users/${username}` 
    const res = await fetch(githubAPIURL)

    if(!res.ok){throw new Error(`Error ${res.status}`)}
    
    const data = await res.json()

    // Name: The Octocat
    // Username: octocat
    // Profile: https://github.com/octocat
    // Public repos: 8
    // Followers: 20000

    console.log(`Name : ${data.name}`)
    console.log(`Username : ${data.login}`)
    console.log(`Profile : ${data.html_url}`)
    console.log(`Public repos : ${data.public_repos}`)
    console.log(`Followers : ${data.followers}`)


    return data
    }catch(err){
        console.error("err"+err)
    }
}



if(username){
    fetchGitHubUserInfo(username)
}else{
    console.error(`error: please provide a GitHub username`)
}