GitHub Profile Details
You are required to build a CLI tool using Node.js that prints public profile details for a GitHub user.

The tool should accept a GitHub username from the terminal. If the user does not pass a username, it should print a friendly error.

Here are some example commands you can run to test your CLI:

bash

node github-profile.js octocat
node github-profile.js missing-user-name-example
node github-profile.js
On successful execution, the output should look like this:

txt

Name: The Octocat
Username: octocat
Profile: https://github.com/octocat
Public repos: 8
Followers: 20000
The exact follower count can be different when you run the command.

If the GitHub user does not exist, print a friendly error:

txt

error: GitHub user not found: missing-user-name-example
If the user does not pass a username, print this error:

txt

error: please provide a GitHub username
Errors should go to stderr, and the command should set a non-zero exit code.

The goal of this project is to practice reading command arguments, calling an API from Node.js, handling failed responses, and printing useful data in the terminal.

roadmap.sh project link : https://roadmap.sh/projects/nodejs-github-profile-details
