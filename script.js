/* =========================================================
   CONTENT — edit these arrays to change the site.
   You shouldn't need to touch the HTML to add or edit entries.

   Tip: any text field can be either
     - one string:            `One paragraph.`
     - or a list of strings:  [`Paragraph 1.`, `Paragraph 2.`]
   Backticks (`) are used so apostrophes like "company's" don't break anything.
   ========================================================= */

// ---------- VSKs: card shows `summary`, pop-up shows the full essay ----------
const vsks = [
  {
    id: "lifelong-learning",
    name: "Lifelong Learning",
    summary: `Taking responsibility for my own learning, in and beyond the classroom.`,
    related: ["yonsei", "ifs-bsc", "core-curriculum", "ict-analytics"], 
    essay: [
      `My journey into Information and Communication Technology (ICT) has taught me the importance of taking responsibility for my own learning. Coming from a business background, I initially found the transition into a more technical field challenging. I was accustomed to approaching problems from a business perspective, so learning to think computationally required me to adjust the way I understood and approached problems.`,
      `This became particularly apparent when I started my first module at SUSS, ICT246 Operating Systems. During the first lesson, I struggled to understand many of the concepts being introduced. Rather than allowing myself to fall behind, I made an effort to revisit the course materials and seek help from my classmates when I encountered difficulties. By reviewing the content and discussing concepts with others, I gradually developed a better understanding of the subject. This experience taught me that learning does not always happen immediately and that I need to identify and adjust my learning strategies according to the challenges I face.`,
      `I further developed this ability during my internship at IFS Capital Limited, where I was given the opportunity to independently develop an internal web application for the company's Balanced Scorecard (BSC) process. Although I had learnt Python and JavaScript during my studies, I was unfamiliar with React and PostgreSQL. I took the initiative to learn these technologies through independent research and practical experimentation so that I could complete the application. This experience showed me that learning does not stop at what is taught in the classroom. It also requires the willingness to acquire new skills when faced with unfamiliar tasks.`,
      `Looking back, I have become more comfortable with not knowing everything from the beginning. Instead of viewing unfamiliar concepts as obstacles, I now see them as opportunities to develop my knowledge and capabilities. I have also learnt that effective learning requires self-direction, reflection and the willingness to seek help when necessary.`,
      `Moving forward, I hope to continue strengthening my technical and analytical capabilities through academic projects, independent learning and practical experiences. As technology continues to evolve, I believe the ability to continuously learn and adapt will be essential in helping me grow as an ICT professional.`,
    ],
  },
  {
    id: "resilience-adaptability",
    name: "Resilience & Adaptability",
    summary: `Stepping outside my comfort zone and adjusting to unfamiliar situations.`,
    related: ["dancex", "ifs-bsc", "yonsei", "core-curriculum"],
    essay: [
      `Throughout my studies and work experiences, I have learnt that being adaptable means being willing to step outside my comfort zone and adjust to unfamiliar situations. My transition from a business background into ICT was one of the first experiences that challenged me to develop this quality.`,
      `When I first started studying ICT at SUSS, I found it difficult to adjust to the technical and computational way of thinking required by my modules. I struggled particularly with my first module, ICT246 Operating Systems, as many of the concepts were unfamiliar to me. Instead of giving up when I could not understand the material immediately, I took the time to revisit the lessons and seek clarification from classmates. This experience taught me to be patient with myself and persistent when learning something unfamiliar.`,
      `I encountered another form of challenge during my internship at IFS Capital Limited. I was given the responsibility of independently designing and developing an internal web application for the company's Balanced Scorecard process. As my colleagues were mainly from the HR discipline rather than technical backgrounds, I had to take considerable responsibility for resolving technical issues that arose during development. I often relied on research, experimentation and trial and error to work through problems. Completing the development and handing over the application gave me greater confidence in my ability to handle unfamiliar responsibilities. It also taught me that being independent does not mean knowing everything, but being resourceful and willing to find ways forward when difficulties arise.`,
      `My six-week summer school programme at Yonsei University in 2025 also gave me an opportunity to develop adaptability outside an academic and work setting. Studying at an overseas university meant adjusting to a different academic environment and teaching style while managing my daily life independently in a foreign country. I also had opportunities to interact and form friendships with students from different backgrounds. Being in an unfamiliar environment encouraged me to become more open to new experiences and more confident in interacting with people beyond my usual surroundings.`,
      `These experiences have helped me recognise that resilience is not simply about overcoming difficulties, but also about being willing to adjust my approach when circumstances change. I have become more comfortable with uncertainty and more confident in taking on responsibilities that may initially seem unfamiliar.`,
      `As I continue developing my career, I hope to carry this mindset into new projects and working environments. I want to remain open to change, approach challenges with persistence and be willing to learn from situations that push me beyond my existing capabilities.`,
    ],
  },
  {
    id: "digital-literacy",
    name: "Digital Literacy",
    summary: `Applying technology to practical needs, and choosing the right tools for the job.`,
    related: ["ifs-bsc", "ict-analytics"],
    essay: [
      `My studies in Information and Communication Technology have helped me understand that digital literacy involves more than knowing how to use software or write code. It also involves recognising how technology can be applied to address practical needs, selecting appropriate tools and understanding how different components work together to create a useful solution.`,
      `One experience that allowed me to apply this understanding was my internship at IFS Capital Limited. I was given the opportunity to develop an internal web application to digitise the company's Balanced Scorecard (BSC) process, which previously relied on Excel. The BSC is a strategic management framework that evaluates organisational performance across four perspectives: financial, customer, internal business processes, and learning and growth. My business background helped me understand the purpose of the framework, while my ICT knowledge allowed me to translate the process into a web-based application.`,
      `I developed the frontend using React, implemented backend functionality using Python, and integrated PostgreSQL to manage the application's data. The application also included automated calculations and allowed upper management to update BSC information directly through the website. This experience helped me appreciate how technology can support business processes when it is developed with the intended users and their needs in mind. Although I completed the development and handed over the application, I did not have the opportunity to carry out testing or deployment.`,
      `I further developed my digital skills through ICT381, where I worked on a full-stack application and gained practical experience with technologies and tools such as React, JavaScript, databases, Docker, AWS and Jenkins. This project exposed me to how different parts of an application can be integrated and how cloud technologies and CI/CD practices support the software development process. Compared with developing the BSC application during my internship, this academic project broadened my understanding of the stages and infrastructure involved in building and delivering software.`,
      `In addition to software development, my ANL201 project allowed me to explore the use of data visualisation through Tableau. By working independently on the project, I gained experience in presenting data in a visual format to make information easier to interpret. This helped me recognise that digital tools are useful not only for building applications, but also for analysing information and communicating insights.`,
      `Through these experiences, I have developed a broader understanding of how digital capabilities can be applied in different contexts. Whether developing an application to support a business process or using data visualisation to communicate information, I have learnt to consider the purpose of the task and how technology can help achieve it.`,
      `I hope to continue developing my ability to apply technology in practical ways, particularly in areas involving software development and data analytics. I am interested in opportunities where I can combine technical skills with an understanding of business needs to contribute to solutions that are useful and meaningful.`,
    ],
  },
];

// ---------- Reflections: one short entry per experience (theory → practice) ----------
// The `id` is used by VSK `related` lists and by connections below.
const reflections = [
  {
    id: "ifs-bsc",
    title: "Work Attachment: IFS Capital Limited",
    type: "Non-academic",
    vsks: ["Lifelong Learning", "Resilience & Adaptability", "Digital Literacy"],
    summary: `Digitising an Excel-based process into a secure internal web application as an HR Tech Intern.`,
    context: [
      `During my internship at IFS Capital Limited as an HR Tech Intern, I was tasked by my supervisor to develop an internal web application to digitise the company's Balanced Scorecard (BSC) process. Previously, the process relied on Excel, where my colleagues had to email different parties to collect the required information before my supervisor manually entered the scores. This made updating and maintaining the BSC a time-consuming process.`,
      `I was excited when I was first given the opportunity to develop the application, as it allowed me to apply what I had learnt in my ICT studies to an actual workplace project. However, I soon realised that the responsibility was greater than I initially expected, as I was handling most of the development independently while also acting as a bridge between the HR and IT teams.`,
    ],
    concept: [
      `The Balanced Scorecard, developed by Robert Kaplan and David Norton, is a strategic management framework that evaluates organisational performance across four perspectives: financial, customer, internal business processes, and learning and growth. Rather than focusing solely on financial results, it provides a broader view of how an organisation measures its performance against its strategic objectives.`,
      `My business background gave me an understanding of the purpose of the BSC and the challenges my HR colleagues faced when managing it through Excel. This helped me understand the business needs behind the project before considering how technology could improve the process.`,
    ],
    application: [
      `Before development, my colleagues explained how the BSC was intended to work and provided me with the existing Excel master file as a reference. I used this as the foundation for the application while introducing additional pages and features that I felt would be useful for upper management when viewing the BSC.`,
      `I was responsible for understanding the HR team's requirements and translating them into technical features. This also involved explaining technical limitations and decisions to my colleagues so that both sides could work towards a solution that met the business needs. I developed the application using React, Python and PostgreSQL, implementing the frontend interface, backend functionality, automated calculations and database integration.`,
      `As I was working on the technical aspects largely on my own, I had to independently research and resolve development issues. I also had to learn React and PostgreSQL, which were unfamiliar to me at the time, while applying the Python and JavaScript knowledge I had gained at SUSS.`,
      `One area that I initially underestimated was application security. A colleague emphasised that the BSC contained confidential figures that could reflect the company's financial performance. This made me realise that a security breach could have serious implications for the organisation. With guidance from the Head of Tech, I implemented security measures such as login authentication, role-based access control, API access protection, input validation and rate limiting.`,
      `I also liaised with the infrastructure team to arrange security scans of the code and discuss a deployment plan for the application. Although I handled most of the technical development independently, this experience showed me the importance of involving different teams when addressing aspects of a project that extended beyond my own expertise.`,
    ],
    learning: [
      `One of my biggest takeaways from this experience was understanding how different disciplines come together to achieve a common goal. Although HR and IT approached the project from different perspectives, both were essential to its development. My understanding of the HR team's needs helped me determine what the application should achieve, while my technical knowledge allowed me to translate those needs into a working solution. I realised that developing a useful application requires more than technical ability; it also requires understanding the business context and communicating effectively with the people involved.`,
      `I also became more conscious of the importance of application security. Before this project, security was not something I had explored in much depth during my studies. Having to handle confidential company information made me more aware of the responsibility that comes with developing applications. Learning and implementing security measures independently was sometimes stressful, as I occasionally doubted whether I was approaching them correctly. However, it encouraged me to research unfamiliar concepts, seek guidance when necessary, and become more mindful of security considerations in software development.`,
      `Completing the application and handing it over was a particularly rewarding moment for me. I felt a sense of accomplishment knowing that I had managed to develop the application and overcome many of the challenges independently. Although I was disappointed that I did not get the opportunity to see the testing and deployment through, I was still glad that I could hand over something I had worked hard to build.`,
      `Looking back, I also recognised that I could have approached the project in a more structured manner. Since I had not worked on a full-stack application for some time, I relied heavily on my existing memory and knowledge instead of revisiting my previous work and establishing a clearer development structure. If given another opportunity, I would spend more time planning the application architecture and organising my code before development. This would help me work more systematically and make the application easier to maintain.`,
    ],
    vskLink: [
      `Lifelong Learning: I demonstrated lifelong learning by independently picking up React, PostgreSQL and application security concepts that I had not previously learnt in depth. As the project introduced requirements beyond my existing knowledge, I had to take the initiative to research unfamiliar technologies and apply what I learnt to the development process. This experience taught me that learning does not stop at what is covered in school, as workplace projects often require me to acquire new knowledge to address practical needs.`,
      `Resilience & Adaptability: Being responsible for most of the development independently challenged me to become more resourceful and persistent when facing unfamiliar technical problems. There were times when I was uncertain whether I was approaching certain issues correctly, particularly when dealing with application security. Nevertheless, I continued researching, experimenting and seeking guidance where necessary. Completing the application despite these challenges gave me greater confidence in handling unfamiliar responsibilities.`,
      `Digital Literacy: I applied my ICT knowledge to digitise an existing business process while becoming more aware of the importance of security and responsible handling of information. Beyond developing the application, implementing authentication, access controls and other security measures taught me to consider not only what an application should do, but also how its information should be protected. This broadened my understanding of what it means to develop a responsible and useful digital solution.`,
    ],
    artefacts: [
      { src: "assets/images/ifs.jpg", caption: "With my colleagues at IFS Capital Limited" },
    ],
  },
  {
    id: "ict-analytics",
    title: "ICT & Analytics",
    type: "Academic",
    vsks: ["Digital Literacy", "Lifelong Learning"],
    summary: `From struggling with programming logic to building applications, understanding DevOps and interpreting data through my Analytics minor.`,
    context: [
      `When I first started my studies at SUSS, my focus was on building a foundation in Information and Communication Technology (ICT). Coming from a Business background with a specialisation in Human Resource Management, transitioning into a technical discipline was a significant adjustment. I had to develop a different way of thinking, particularly when approaching problems logically and translating solutions into code.`,
      `In Year 3, I began pursuing a minor in Analytics, which allowed me to revisit aspects of my previous Business studies while developing new technical and analytical capabilities. Over time, I began to recognise how these two areas complemented each other. My ICT studies taught me how to develop technological solutions, while Analytics expanded my ability to interpret data and communicate information. Together, they shaped my understanding of how digital technologies can be applied to address practical needs.`,
    ],
    application: [
      `My initial experience with programming was challenging. When I first took ICT133 Structured Programming, I struggled with understanding programming logic and breaking down problems into smaller steps. Coming from a Business background, programming required me to approach problems in a more logical and structured manner.`,
      `Through reviewing my work and practising independently, I gradually became more comfortable with programming. I also started to enjoy completing assignments and seeing my code work as intended. As I progressed through ICT162 Object-Oriented Programming and ICT239 Web Application Development, I developed a better understanding of how to structure and build applications.`,
      `ICT239 was particularly valuable because it introduced me to web application development using Python and Flask, alongside concepts such as API development, MongoDB and the Model-View-Controller (MVC) architecture. MVC separates an application into different components responsible for managing data, displaying the user interface and handling application logic. Understanding how these components work together gave me a better foundation for approaching web application development.`,
      `This knowledge became particularly relevant during my internship at IFS Capital Limited, where I developed an internal Balanced Scorecard (BSC) web application. I applied the Python knowledge I had gained at SUSS to develop the backend, while independently learning React and PostgreSQL to meet the project's requirements. Through this experience, I realised that classroom knowledge provided an important foundation, but developing a practical solution often required me to expand beyond what I had previously learnt.`,
      `As I progressed through my ICT studies, I began to understand that software development involved more than simply writing code and building applications. This became particularly apparent in ICT381 Software Engineering and DevOps.`,
      `Unlike my earlier programming modules, ICT381 required me to consider the broader software development lifecycle. I was introduced to DevOps principles and had to integrate different tools and services, establish CI/CD pipelines and understand how testing and deployment fit into the development process.`,
      `One concept I found particularly important was Continuous Integration and Continuous Delivery/Deployment (CI/CD). It involves automating stages of the software development process, such as integrating code changes, running tests and preparing or deploying updates. This helps identify issues earlier and makes the process of delivering software more consistent.`,
      `Having little prior experience with DevOps, I initially found it challenging to understand how the different tools and processes worked together. Through the module, I gradually developed a broader understanding of how software moves beyond development into testing and deployment. It also made me realise that knowing how to develop an application does not necessarily mean I understand how to maintain and deliver it effectively. Although I became more familiar with the overall process, automation, testing and deployment are still areas where I would like to gain more practical experience.`,
      `In Year 3, beginning my Analytics minor allowed me to explore another aspect of digital technology. Having previously studied Business, some of the subject matter felt familiar, but the technical approaches to analysing data introduced new challenges.`,
      `Through modules in data mining, association and clustering, and predictive modelling, I was introduced to different techniques for analysing data and understanding patterns. I found some of the algorithms and their outputs particularly challenging because the concepts could be quite abstract. I had to move beyond simply obtaining results and understand what the techniques were doing and what those results actually meant.`,
      `Whenever I struggled with these concepts, I revisited lecture materials and recorded lessons to listen to the explanations again. This helped me gradually develop a better understanding of the algorithms and become more comfortable interpreting their outputs. Although I still find some of these concepts challenging, I have become more confident in making sense of the results.`,
      `Another important aspect of my analytical development came from ANL201 Data Visualisation for Business. Through my individual Tableau assessment, I learnt that effective data visualisation involves more than simply choosing familiar charts such as bar charts, pie charts or line charts. Different visualisations can communicate different aspects of the data more effectively, depending on what information needs to be highlighted.`,
      `I also learnt how to organise a dashboard so that the most important visualisations stood out. This made me more conscious of how the arrangement and selection of visualisations influence the way people interpret information. I realised that presenting data is not just about displaying information, but also about making it understandable and drawing attention to what matters most.`,
    ],
    learning: [
      `Looking back, my development in ICT and Analytics has broadened my understanding of what it means to be digitally literate. Initially, I viewed technology mainly from the perspective of learning how to code and build applications. However, my experiences gradually showed me that digital literacy also involves understanding how different technologies work, selecting appropriate tools, interpreting information and communicating findings effectively.`,
      `My ICT studies developed my ability to build applications and understand the technologies that support them. My exposure to DevOps further showed me the importance of considering the wider software development lifecycle rather than focusing solely on application development. Meanwhile, Analytics taught me to approach data more critically, understand analytical outputs and consider how information should be presented to others.`,
      `I also began to recognise how my Business background complemented my technical and analytical knowledge. Understanding business contexts helps me consider the purpose behind a technological solution, while my ICT and Analytics knowledge allows me to explore how technology and data can support those needs. This became particularly evident during my internship, where I had to understand the HR team's requirements before translating them into technical features.`,
      `These experiences have shaped my interest in combining business understanding, technical knowledge and analytical thinking to develop solutions that are not only functional but also meaningful to their intended users.`,
    ],
    vskLink: [
      `Digital Literacy: This was one of the main competencies I developed throughout my ICT and Analytics studies. I strengthened my ability to use digital technologies to build applications, work with development tools, analyse data and communicate information. Beyond learning particular software or programming languages, I developed a better understanding of how technologies can be applied to different purposes. From developing web applications and understanding software delivery processes to interpreting analytical outputs and designing Tableau dashboards, I learnt to consider not only how digital tools work, but also how they can be used effectively to address problems and communicate information.`,
      `Lifelong Learning: Developing my digital capabilities required me to take responsibility for my own learning, particularly when encountering unfamiliar technologies and challenging concepts. Whether revisiting lecture recordings to understand analytical algorithms or independently exploring technologies required for practical applications, I learnt to identify gaps in my understanding and take steps to address them. This reinforced the importance of continuously developing my knowledge as technologies and the demands of different projects evolve.`,
    ],
    ahead: `Moving forward, I hope to continue strengthening my capabilities in software development and data analytics. In particular, I would like to gain more practical experience in areas such as DevOps, automation and predictive modelling, where I am still developing my confidence. Ultimately, I hope to combine my technical knowledge, analytical thinking and business understanding to develop digital solutions that address real-world needs and create meaningful value for the people and organisations using them.`,
    artefacts: [
      { src: "assets/images/dashboard.png", caption: "ANL201 Tableau dashboard on pre-sales lead engagement. Key metrics are placed at the top for quick reference, with each chart type chosen to suit its question, from comparing engagement tiers across lead statuses to tracking monthly lead trends." },
    ],
  },
  {
    id: "core-curriculum",
    title: "Learning Beyond the Classroom",
    type: "Academic",
    vsks: ["Lifelong Learning", "Resilience & Adaptability"],
    summary: `Ecosystem restoration in Krabi and sustainability workshops for seniors with City Sprouts, learning far outside my ICT discipline.`,
    context: [
      `Throughout my studies at SUSS, the Core Curriculum provided opportunities for me to explore areas beyond my main discipline of Information and Communication Technology. Through different forms of experiential and community-based learning, I was exposed to unfamiliar environments, social issues and groups of people. Two experiences that left a particularly strong impression on me were NIE351 Interdisciplinary Global Learning and NIE301 Learning with Communities.`,
      `For NIE351, I participated in an overseas learning experience in Krabi, Thailand, which focused on community-based ecosystem restoration and the role of local communities in conservation efforts. For NIE301, I worked with City Sprouts on a community project called "Grow, Nourish and Sustain", which aimed to address food security issues in Singapore by empowering seniors to adopt sustainable practices.`,
      `Although these experiences focused on different areas, both allowed me to step beyond my technical background and learn through direct engagement with the environment and the community.`,
    ],
    application: [
      `During the NIE351 trip to Krabi, we participated in various fieldwork activities to understand different ecosystems, including mangroves, seagrass and coral reefs. We planted mangrove seedlings, kayaked through mangrove forests to observe the different mangrove species and wildlife, and walked through the mangroves to understand their ecological environment. We also went snorkelling to observe the condition of coral reefs and conducted water clarity tests to assess whether the conditions were suitable for seagrass and dugongs.`,
      `One aspect that stood out to me was seeing how organisations such as NatureMind-ED worked alongside local communities to restore and protect these ecosystems. Being able to participate in the restoration activities and observe the effort involved gave me a better appreciation of how environmental conservation requires both ecological knowledge and active community involvement.`,
      `For NIE301, my group collaborated with City Sprouts to organise two days of workshops for seniors interested in gardening and sustainable practices. Our workshops consisted of three main activities: an eco-enzyme workshop, an edible garden workshop and a soil inoculant workshop. We were responsible for preparing the materials and facilitating the activities, with guidance and resources provided by City Sprouts mentors.`,
      `My role was mainly to support the workshop facilitation. While my groupmates conducted the presentations and guided the activities, I observed the participants and assisted seniors who had difficulties following the instructions or completing the activities. I also took photographs to document the workshops.`,
      `One challenge was that gardening and food sustainability were unfamiliar subjects to me as an ICT student. Since we were responsible for conducting the workshops, we had to ensure that the information we shared was accurate and understandable. To prepare ourselves, we conducted independent research online and practised the activities beforehand. For example, soil inoculant was something we were initially unfamiliar with, so we experimented with making it ourselves at home and prepared samples to ensure that the activity could be carried out successfully. Whenever we had doubts about the information we found, we approached the City Sprouts mentors to verify our understanding.`,
    ],
    learning: [
      `One of my biggest takeaways from these experiences was realising that learning is not restricted to my academic discipline. Although I was studying Information and Communication Technology, both experiences required me to engage with subjects outside my area of expertise. In Krabi, I gained firsthand exposure to environmental conservation and ecosystem restoration, while the City Sprouts project required me to learn about gardening and food sustainability so that I could contribute meaningfully to the workshops. These experiences reinforced my belief that knowledge is accessible beyond what we study in school, as long as we are willing to put in the effort to research, practise and learn. At the same time, I learnt that having access to information comes with the responsibility of verifying its accuracy before applying or sharing it with others.`,
      `The Krabi experience also challenged me personally. Although the overseas learning experience was a mandatory component of NIE351, I participated without any friends accompanying me. As someone who is more introverted and finds it difficult to initiate conversations with unfamiliar people, I was initially nervous and anxious, especially when many of the other students seemed to already know one another. However, I did not want this to prevent me from enjoying the experience. I gradually pushed myself to step outside my comfort zone by initiating conversations and making friends on the plane and at the airport. This helped me become more comfortable interacting with others throughout the trip.`,
      `Looking back, I realised that this experience also played a part in how I interacted with people in subsequent environments. For instance, during my internship, I found myself more comfortable approaching and interacting with other interns, even when they were from different departments. Although the trip did not completely change my personality, it helped me become more willing to take the initiative when meeting unfamiliar people.`,
      `Another important takeaway from Krabi was developing a greater awareness of environmental responsibility. Seeing the condition of the ecosystems firsthand and witnessing the efforts of NatureMind-ED and local communities made me realise that conservation is not only about preventing further environmental damage, but also about restoring ecosystems that have already been affected. I also came to appreciate that contributing to conservation does not necessarily require participating in large-scale projects or being part of an organisation. Small, everyday actions by individuals can also contribute towards protecting and restoring the environment.`,
      `Through the City Sprouts project, I also gained a better appreciation of the responsibility involved in community engagement. Although we were not experts in gardening or food sustainability, we were entrusted with sharing information and facilitating activities for the seniors. This taught me the importance of being adequately prepared, acknowledging the limits of my own knowledge and seeking guidance when necessary. I realised that contributing to a community does not always mean having all the answers, but also being willing to learn and making an effort to share what I have learnt responsibly.`,
      `Overall, these experiences showed me that personal development does not always come from major changes in how I think or behave. Sometimes, it comes from gradually becoming more comfortable with unfamiliar situations, taking responsibility when faced with new challenges and recognising that there is always something to learn from the people and environments around me.`,
    ],
    vskLink: [
      `Lifelong Learning: I demonstrated lifelong learning by actively exploring subjects beyond my ICT background. Through the fieldwork in Krabi, I gained firsthand exposure to ecosystem restoration and environmental conservation. For the City Sprouts project, I independently researched and experimented with unfamiliar gardening concepts before facilitating the workshops. These experiences reinforced my belief that learning is not limited to what is taught in school, but also depends on my willingness to seek out new knowledge and apply it in different situations.`,
      `Resilience & Adaptability: I developed this competency through stepping outside my comfort zone during the overseas learning experience in Krabi. Despite initially feeling anxious about travelling without familiar friends, I took the initiative to approach unfamiliar people and build new friendships. This gradually made me more comfortable interacting with people I did not know, which I was also able to carry into my subsequent internship experience. Both experiences also required me to adapt to unfamiliar environments and responsibilities, whether navigating a new social environment or contributing to a project outside my area of expertise.`,
    ],
    ahead: `Moving forward, I hope to carry these lessons into my academic and professional journey. As I continue developing my technical and analytical knowledge, I want to remain open to learning beyond my field and understanding the different contexts in which my knowledge can be applied. These experiences have reminded me that meaningful contributions do not always come from having specialised knowledge in every area, but from being willing to learn, adapt and work with others towards a common goal.`,
    artefacts: [
      { src: "assets/images/nie351.jpg", caption: "NIE351 TG04 with NatureMind-ED on the final day of our Krabi trip" },
      { src: "assets/images/nie301.jpg", caption: "A group photo after conducting our first workshop with City Sprouts" },
    ],
  },
  {
    id: "dancex",
    title: "Dance(X) KDC",
    type: "Non-academic",
    vsks: ["Resilience & Adaptability"],
    summary: `Adapting to different people and learning paces as an IC in SUSS's K-pop dance club.`,
    context: `During my time at SUSS, I was actively involved in Dance(X) KDC, where I participated in weekly dance practices, performance preparations and worked with different groups to produce dance covers. Through these experiences, I had opportunities to meet and collaborate with people from different academic years and backgrounds. I also took on the role of an IC, where I was responsible for coordinating performance outfits, ensuring the cleanliness and consistency of dance choreography, arranging schedules and communicating with the club's EXCO members.`,
    application: [
      `Being involved in KDC taught me that working with different people requires patience, understanding and adaptability. Everyone has different learning styles, abilities and paces, which can sometimes make it challenging to work towards a common goal, especially when preparing for performances within a limited timeframe.`,
      `One experience that stood out to me was working with a group of members who were completely new to dancing. Despite being receptive to feedback from our instructors and coaches, they found it difficult to apply and retain corrections, which affected the group's progress. With only a few practice sessions remaining, my dance IC and I realised that repeatedly going through the same movements was not helping the members improve as effectively as we had hoped. We therefore changed our approach by getting them to recall the choreography and verbally explain how each movement should be executed. This encouraged them to practise more consciously at home and made our subsequent practice sessions more efficient.`,
      `Looking back, I realised that this approach was similar to the concept of retrieval practice, where learners actively recall information rather than simply reviewing it. Although I was not consciously applying this technique at the time, I found that encouraging members to recall and explain the choreography helped them become more aware of how each movement should be executed. This made me realise that understanding how people learn can help me become a more effective leader, as sometimes changing the way we teach or communicate can be more beneficial than simply increasing the amount of practice.`,
    ],
    learning: [
      `Through experiences like this, I gradually learnt that being an IC was not simply about making arrangements and ensuring that everyone was prepared for performances. It also meant understanding the people I was working with and recognising that different situations required different approaches. I became more patient when working with others, more mindful of how I communicated and more willing to adjust my expectations and methods to help the group progress.`,
      `Beyond differences in learning styles and abilities, working in KDC also exposed me to people with different opinions and stronger personalities. I learnt that working together did not always mean everyone would see things the same way. It required me to be more patient, considerate of others' perspectives and mindful of how I communicated my own thoughts. Over time, I became more aware of the importance of balancing my own views with those of others while keeping the group's shared goals in mind.`,
      `KDC also helped me develop greater maturity and confidence in taking on responsibilities. Balancing performance preparations, coordinating with members and communicating with the club's EXCO required me to be more organised and accountable. I learnt to take ownership of my responsibilities while recognising the importance of working together with others rather than trying to manage everything on my own.`,
    ],
    vskLink: `Resilience & Adaptability: My involvement in KDC developed my ability to adapt to different people and situations. Through working with members who had varying levels of dance experience and different personalities, I learnt to be more patient and flexible rather than expecting everyone to learn, communicate or work in the same way. Taking on the role of an IC also taught me to manage responsibilities, respond to challenges and adjust my approach when things did not go as planned. These experiences have shaped how I approach teamwork and leadership. Moving forward, I hope to carry this understanding into future academic and professional settings, where working with people who have different strengths, experiences and working styles will require me to remain patient, adaptable and considerate of others.`,
    artefacts: [
      { src: "assets/images/cgig.jpg", caption: "Performance for Student Life Fair in Jan 2025 as an IC" },
      { src: "assets/images/jas.jpg", caption: "Performance for Amid the Noise Production in Sep 2023, my first performance with KDC" },
    ],
  },
  {
    id: "yonsei",
    title: "Yonsei International Summer School (YISS)",
    type: "Non-academic",
    vsks: ["Resilience & Adaptability", "Lifelong Learning"],
    summary: `Six weeks in Seoul studying how the Korean Wave shapes international consumer behaviour.`,
    context: `In 2025, I attended a six-week summer school programme at Yonsei University in South Korea, where I took a course titled K-Wave in International Consumer Insight. The programme gave me the opportunity to experience a different academic environment, meet students from different backgrounds and live overseas independently for the first time.`,
    concept: `The course introduced consumer behaviour and branding frameworks, including the Means-End Chain Model, which links a brand's attributes to the benefits consumers experience and the personal values they associate with them, as well as Maslow's Hierarchy of Needs, the FCB Grid and Brand Personality. These frameworks helped me understand how brands influence consumer perceptions, motivations and emotional connections.`,
    application: [
      `For our final group presentation, we chose K-pop and focused on SHINee. We applied the Means-End Chain Model to explore why fans connect with the group. Our analysis found that attributes such as their music, performances and personalities create feelings of entertainment, nostalgia and emotional fulfilment. We also recognised how their friendship, support for one another and connection with Shawols create a sense of unity and emotional support.`,
      `I found the emotional consequences particularly meaningful because they showed me how a brand can become more than something consumers enjoy. It can also become a source of comfort and emotional connection. My contributions included developing the brand touchpoint matrix and brand engagement section.`,
      `Outside the coursework, the classes involved more group discussions and activities compared with my ICT classes at SUSS. This gave me opportunities to exchange ideas and learn from students with different disciplines and perspectives.`,
    ],
    learning: [
      `One of the biggest challenges I faced was moving into the dormitory. As it was my first time living overseas without my parents, I initially felt anxious about navigating an unfamiliar environment. I had to find my way around campus, understand how the facilities worked and manage my daily responsibilities. Even something as simple as doing laundry became a challenge because the instructions were in Korean, and I barely knew anyone apart from my roommate.`,
      `Instead of relying on others to figure things out for me, I translated the instructions myself and observed how other students did their laundry. Through this, I gradually learnt how to use the facilities and manage my own routine. It taught me to be resourceful and find ways to overcome unfamiliar situations, even when I initially felt uncertain.`,
      `As the programme went on, I also became more comfortable exploring places, having meals and carrying out daily activities on my own. I realised that independence was not simply about being physically away from my parents, but also about learning to take responsibility and trust myself to handle everyday challenges.`,
      `Living alongside people of different nationalities and studying in a different academic environment also exposed me to perspectives and experiences beyond what I was familiar with. Overall, the programme helped me become more independent, open-minded and confident in stepping outside my comfort zone.`,
    ],
    vskLink: [
      `Resilience & Adaptability: I developed this competency when adjusting to an unfamiliar living environment and overcoming the initial anxiety of managing things independently. Rather than allowing the language barrier and unfamiliar routines to discourage me, I found ways to understand the instructions and learn by observing others. This taught me to remain resourceful and adapt when faced with situations outside my comfort zone. I can carry this confidence into future situations where I need to navigate unfamiliar environments or take on new responsibilities.`,
      `Lifelong Learning: I developed this competency by remaining open to learning beyond my ICT studies and familiar academic environment. Through the six-week course, I explored business and consumer behaviour concepts, while adapting to a different learning environment encouraged me to participate in more group discussions and learn through exchanging ideas. Interacting with international students also exposed me to different ways of thinking. I learnt that broadening my knowledge means being willing to step into unfamiliar environments, listen to others, consider perspectives beyond my own and learn from different experiences.`,
    ],
    artefacts: [
      { src: "assets/images/yonsei_grad.jpg", caption: "Completing Yonsei University's six-week summer school programme in 2025, my first time studying and living independently overseas." },
      { src: "assets/images/yonsei_prof.jpg", caption: "With Professor Cham, who taught K-Wave in International Consumer Insight." },
    ],
  },
];

// ---------- Connections: themes linking reflections ----------

const connections = [
  {
    theme: "Bridging Business and Technology",
    text: [
      `My business background and ICT studies came together most clearly during my internship at IFS Capital Limited. Understanding the Balanced Scorecard as a management framework helped me appreciate the purpose behind the system and the needs of the HR team. My ICT knowledge then allowed me to translate those requirements into a working web application. This experience showed me how business understanding and technical capabilities can complement each other when developing practical solutions.`,
      `My subsequent experience in ICT381 further broadened this understanding. While my internship focused on developing the application, ICT381 introduced me to the wider software development process, particularly testing, automation and deployment. It made me realise that building an application is only one part of delivering a reliable solution. Similarly, ANL201 taught me that working with data does not end with analysis; information also needs to be presented clearly so that others can understand and use it.`,
      `Together, these experiences shaped my understanding that technology creates value when it addresses an actual need and makes information or processes more useful to its intended users. They also influenced the kind of professional I hope to become: someone who can understand business requirements, apply technical and analytical knowledge, and develop solutions that are both functional and meaningful.`,
    ],
    links: ["ifs-bsc", "ict-analytics"],
  },
  {
    theme: "Learning Beyond My Comfort Zone",
    text: [
      `Another connection across my experiences is how I learnt to approach unfamiliar situations. When I first encountered ICT246 Operating Systems, I struggled to understand the concepts during the initial lessons. Instead of allowing that difficulty to discourage me, I revisited the learning materials at my own pace until I became more comfortable with the subject. This taught me that understanding does not always happen immediately, and that I need to identify gaps in my knowledge and take the initiative to address them.`,
      `I carried this approach into later experiences, although the challenges were different. During my internship at IFS Capital, I had to independently learn React and PostgreSQL because they were technologies I had not previously worked with. Rather than relying only on what I already knew, I researched unfamiliar concepts, experimented with different approaches and learnt through trial and error. At Yonsei, I applied a similar mindset outside the academic setting. When faced with unfamiliar surroundings, language barriers and living independently, I learnt to observe, seek information and work things out for myself.`,
      `My overseas experiences also helped me become more comfortable interacting with unfamiliar people. During my trip to Krabi, travelling without familiar friends pushed me to initiate conversations and connect with others. This later made me more comfortable approaching interns from different departments during my internship at IFS Capital. At the same time, my experience in Dance(X) KDC reminded me that adapting is not always about learning something new independently. Working with members who had different learning styles and paces required me to adjust how I communicated and guided others.`,
      `Looking across these experiences, I realised that being adaptable involves more than simply persevering when things become difficult. It also means recognising what is not working, being willing to change my approach and taking responsibility for my own progress. This is a mindset I hope to carry forward as I continue learning and encounter new challenges in my professional life.`,
    ],
    links: ["ifs-bsc", "yonsei", "core-curriculum", "dancex"],
  },
];

/* RENDERING — builds the page from the data above. */

// Create an element with a class and text.
// textContent (not innerHTML) shows your text exactly as typed.
function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// Accept a string or a list of strings; return <p> elements.
function paragraphs(text) {
  const list = Array.isArray(text) ? text : [text];
  return list.map((t) => el("p", "", t));
}

function tagRow(type, vskNames) {
  const tags = el("div", "tags");
  if (type) tags.append(el("span", "tag tag-type", type));
  vskNames.forEach((v) => tags.append(el("span", "tag", v)));
  return tags;
}

// Buttons that open reflections, used under VSK essays and in connections.
function reflectionLinks(ids) {
  const wrap = el("div", "connection-links");
  ids.forEach((id) => {
    const r = reflections.find((x) => x.id === id);
    if (!r) return; // skip typos in ids instead of crashing
    const btn = el("button", "", r.title);
    btn.addEventListener("click", () => openReflection(id));
    wrap.append(btn);
  });
  return wrap;
}

function renderVsks() {
  const grid = document.getElementById("vsk-grid");
  vsks.forEach((v) => {
    const card = el("button", "card reflection-card");
    card.append(el("h3", "", v.name), el("p", "", v.summary), el("span", "read-more", "Read reflection →"));
    card.addEventListener("click", () => openVsk(v.id));
    grid.append(card);
  });
}

function renderReflections(filter = "all") {
  const grid = document.getElementById("reflection-grid");
  grid.replaceChildren();
  reflections
    .filter((r) => filter === "all" || r.type === filter)
    .forEach((r) => {
      const card = el("button", "card reflection-card");
      card.append(tagRow(r.type, r.vsks), el("h3", "", r.title), el("p", "", r.summary), el("span", "read-more", "Read reflection →"));
      card.addEventListener("click", () => openReflection(r.id));
      grid.append(card);
    });
}

function renderConnections() {
  const list = document.getElementById("connection-list");
  connections.forEach((c) => {
    const card = el("div", "card connection");
    card.append(el("h3", "", c.theme), ...paragraphs(c.text), reflectionLinks(c.links));
    list.append(card);
  });
}

/* ----- Pop-up (shared by VSKs and reflections) ----- */
const modal = document.getElementById("reflection-modal");
const modalContent = document.getElementById("modal-content");

function showModal(nodes) {
  modalContent.replaceChildren(...nodes);
  if (!modal.open) modal.showModal(); // native <dialog>: Esc closes it automatically
  modal.scrollTop = 0;
}

function openVsk(id) {
  const v = vsks.find((x) => x.id === id);
  if (!v) return;
  const nodes = [tagRow("VSK", []), el("h2", "", v.name), el("p", "lead", v.summary)];
  const body = el("div", "modal-block");
  body.append(...paragraphs(v.essay));
  nodes.push(body);
  if (v.related && v.related.length) {
    const block = el("div", "modal-block");
    block.append(el("h4", "", "Related experiences"), reflectionLinks(v.related));
    nodes.push(block);
  }
  showModal(nodes);
}

function openReflection(id) {
  const r = reflections.find((x) => x.id === id);
  if (!r) return;
  const nodes = [tagRow(r.type, r.vsks), el("h2", "", r.title)];

  [
    ["Context", r.context],
    ["Concept / Theory", r.concept],
    ["Applying it in practice", r.application],
    ["What I learnt", r.learning],
    ["Values, Skills & Knowledge", r.vskLink],
  ].forEach(([heading, text]) => {
    if (!text) return;
    const block = el("div", "modal-block");
    block.append(el("h4", "", heading), ...paragraphs(text));
    nodes.push(block);
  });

  if (r.artefacts && r.artefacts.length) {
    const block = el("div", "modal-block");
    block.append(el("h4", "", "Evidence"));
    const wrap = el("div", "artefacts");
    r.artefacts.forEach((a) => {
      const fig = el("figure", "artefact");
      if (a.src) {
        const img = el("img");
        img.src = a.src;
        img.alt = a.caption;
        img.loading = "lazy";
        fig.append(img);
      } else {
        fig.append(el("div", "artefact-placeholder", "Artefact goes here"));
      }
      fig.append(el("figcaption", "", a.caption));
      wrap.append(fig);
    });
    block.append(wrap);
    nodes.push(block);
  }

  showModal(nodes);
}

modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
// Clicking the dark backdrop (outside the box) closes it too.
modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

/* ----- Filter buttons ----- */
document.querySelectorAll(".filter").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderReflections(btn.dataset.filter);
  });
});

/* ----- Mobile menu ----- */
const toggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

/* ----- Build the page ----- */
renderVsks();
renderReflections();
renderConnections();