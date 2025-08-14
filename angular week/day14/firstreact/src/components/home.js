function Home()
{
        const developer ='Nikhil Shah';
   const  teamSize =10;
   const teamMembers = ['Nikhil','Ankit','Vishal','Pankaj','Ravi'];
   const projectInfo={
        projectName:'Banking System',
        projectDuration:'2 months',
        projectStatus:'Completed',
        projectTeamMembers: ['Nikhil','Ankit','Vishal','Pankaj','Ravi'], 
        projectTeamSize:10,
        projectDeveloper:'Nikhil Shah'
    }
    return (
        <div className="Home">
            <h1>Welcome to the Home Component</h1>
            <h2>Developer: {developer}</h2>
            <h3>Team Size: {teamSize}</h3>
            <h4>Team Members: {teamMembers.join(', ')}</h4>
            <h5>Project Name: {projectInfo.projectName}</h5>
            <p>Project Duration: {projectInfo.projectDuration}</p>
            <p>Project Status: {projectInfo.projectStatus}</p>
            <p>Project Team Members: {projectInfo.projectTeamMembers.join(', ')}</p>
            <p>Project Team Size: {projectInfo.projectTeamSize}</p>
            <p>Project Developer: {projectInfo.projectDeveloper}</p>
        </div>
    )  
}
export default Home;