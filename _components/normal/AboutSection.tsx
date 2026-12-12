"use client";

import {
  TextRevealCard,
  TextRevealCardDescription,
  TextRevealCardTitle,
} from "../ui/text-reveal-card";

 

export default function AboutSection(){
    return(
        <div id="about">
          <h1 className="mt-[5rem] bg-clip-text text-transparent text-center bg-gradient-to-b from-neutral-900 to-neutral-700 dark:from-neutral-600 dark:to-white text-l md:text-2xl lg:text-5xl font-sans py-2 md:py-10 relative z-20 font-bold tracking-tight">Profile</h1>  
          <TextRevealCardPreview/>
        </div>
        
    )
}

function TextRevealCardPreview() {
  
  return (
    <div  className="flex items-center justify-center h-[20rem] rounded-2xl w-full  ">
      <TextRevealCard
        text="You know the business"
        revealText="I know the chemistry "
      >
        <TextRevealCardTitle>
          Sometimes, you just need to see it.
        </TextRevealCardTitle>
        <TextRevealCardDescription>
                <span className="ml-10">ٍStrong Junior</span> Software Engineer passionate about building intelligent, scalable, and user-focused software.
                      I work across ServiceNow engineering (CAD-certified, scoped apps, integrations, workflow automation).
                      Most recently, I focused on full-stack development (Node.js, .NET, Angular, modern frontend frameworks), building MoviePlatform: an ASP.NET Core (.NET 10) Web API with EF Core, SQL Server, and JWT role-based auth, plus an Angular frontend. I built it with Claude as my AI pair programmer, using a spec-driven workflow with squad-kit. Each feature started as a story and an implementation plan before any code was written, and I verified it with xUnit tests and Postman, and data science with Python
                      <br/>
                      I enjoy solving complex problems and turning ideas into impactful digital experiences.
        
        </TextRevealCardDescription>
      
        
      </TextRevealCard>
      <div>

      </div>
    </div>
  );
}
