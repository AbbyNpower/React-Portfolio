import Data from '../assets/Data Analytics.png'
import Fitness from '../assets/Fitness app.jpg'
import Care from '../assets/Healthcare.jpg'

const Projects = () => {
  return (
   <section id="projects" class="projects">
        <h2>My Projects</h2>
        <div class="project-grid">
            <div class="project-card">
                <img src={Data} alt="Image of Data from Pixabay" width="200"/>
                <br />
                <h3>Healthcare Analytics Dashboard</h3>
                <br />
                <p>Analyze patient admissions, wait times, diagnoses, or length of stay using visualization and KPI creation.</p>
                <a href="#projects" class="btn">View Project</a>
            </div>
            <div class="project-card">
                <img src={Fitness} alt="Image for Fitness app" width="200"/>
                <h3>FitLink Fitness App</h3>
                <br />
                <p>A safe fitness accountability partner matching app that uses secure authentication and smart algorithms to connect users with verified partners based on goals</p>
                <a href="#projects" class="btn">View Project</a>
            </div>
            <div class="project-card">
                <img src={Care} alt="Image of Technology from Pixabay" width="200"/>
                <h3>Hospital Staff Scheduling Optimization</h3>
                <br />
                <p>A staffing model to reduce overtime or shortages using algorithms, data modeling, and analytics.</p>
                <a href="#projects" class="btn">View Project</a>
            </div>
        </div>
      </section>
  )
}
export default Projects