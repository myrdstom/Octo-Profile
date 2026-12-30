[![Netlify Status](https://api.netlify.com/api/v1/badges/f4667944-6e9b-4914-bbeb-5f50968c775d/deploy-status)](https://app.netlify.com/sites/trusting-snyder-8aafe8/deploys)

## Octo-Profile

A restyled look at your GitHub profile. It shows your top repositories and  a visualization of you're most used languages, starred repositories and more

### Hosting
This application is hosted on [Netlify](https://trusting-snyder-8aafe8.netlify.app/)

# Setup
- Go to the [Github developer website](`https://github.com/settings/applications/new`)
- Obtain a `client Id` and `client secret`
- `cp .env.example  .env` 
- clone the Github repo from `https://github.com/myrdstom/Octo-Profile.git`
- in the root folder run `npm install`
- start the application with the `npm run start` command

# Releasing
Pull requests collect in `develop`. To publish them, open **Actions > Release** on GitHub, choose **Run workflow** and keep the branch set to `develop`. Pick patch for fixes, minor for new features, or major for big or breaking changes; the first release is `v1.0.0`. It runs the checks, moves `main` up to `develop` and lists what went out. Netlify should publish `main`.

# Demo Video

A brief [video](https://www.loom.com/share/064a7a2dfa15404aaa691a45e1b90b13) showing a user utilizing the application

### Screenshots

#### Landing Page
<img width="1617" alt="Screenshot 2020-03-22 at 19 16 13" src="https://user-images.githubusercontent.com/30922279/77254457-1efa1980-6c72-11ea-87bd-9ba70de83e6e.png">



#### Profile Summary
<img width="1560" alt="Screenshot 2020-03-22 at 19 22 03" src="https://user-images.githubusercontent.com/30922279/77254507-74362b00-6c72-11ea-99d6-f663179ae98d.png">

#### Visualizations
<img width="1617" alt="Screenshot 2020-03-22 at 19 16 53" src="https://user-images.githubusercontent.com/30922279/77254468-2f11f900-6c72-11ea-9756-78e19df7e765.png"
