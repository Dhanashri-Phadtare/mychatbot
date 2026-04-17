   /*script.js for ai-chatbot*/     
        
        
        function chat(){
                let input = document.getElementById("userinput").value;
                let chatbox = document.getElementById("chatbox");

                chatbox.innerHTML += "<div class='message user'><b>user :</b>"+input+"</div>";
                let reply=" ";
               
                if(input.toLowerCase()=="hello"){
                    reply="Hello Student, How can I help you ?";
                }
                else if(input.toLowerCase()=="hi"){
                    reply="Hello Student, How can I help you ?";
                }
                
                else if(input.toLowerCase()=="science"){
                    reply="The Science faculty uses systematic observation and experimentation to understand the physical and natural world. Duration : 4 yrs   fees:20,000 INR";
                }

                else if(input.toLowerCase()=="commerce"){
                     reply="Commerce is centered on the study of business, trade, markets, and the economy. It includes core subjects like Accountancy, Business Studies, Economics, and Finance to prepare students for the corporate world. Duration : 4 yrs   fees:20,000 INR ";
                }

                else if(input.toLowerCase()=="arts"){
                    reply="The Arts faculty focuses on human culture, creative expression, and critical thinking. It covers subjects like Literature, History, Philosophy, and Fine Arts to explore how people process and document the human experience.  Duration : 4 yrs   fees:20,000 INR";
                }

                else if(input.toLowerCase()=="computer science"){
                    reply="Computer Science is the study of computation, information, and automation through both hardware and software. Duration : 4 yrs   fees:20,000 INR";
                }
 
                else if(input.toLowerCase()=="vocational"){
                    reply="Vocational education focuses on providing practical, hands-on training for specific trades or technical professions. Duration : 4 yrs   fees:27,000 INR ";
                }
 
                else if(input.toLowerCase()=="management"){
                    reply="Management focuses on the principles of planning, organizing, leading, and controlling resources to achieve specific organizational goals efficiently. It covers essential topics  Duration : 4 yrs   fees:30,000 INR";
                }

                else if(input.toLowerCase()=="literature"){
                    reply="Literature involves the study of written works, including novels, poetry, drama, and essays, to explore universal themes and human emotions. Students analyze the use of language, symbolism, and historical context to understand how stories reflect and shape various cultures across different eras. Duration : 4 yrs   fees:20,000 INR  ";
                }
                 else if(input.toLowerCase()=="social science"){
                    reply="Social Science explores the relationships between individuals and societies as well as the functioning of government and social institutions. Subjects like Sociology, Political Science, and Anthropology help students understand human behavior on a structural level. Duration : 4 yrs   fees:25,000 INR ";
                }
                 else if(input.toLowerCase()=="psycology"){
                    reply="Psychology is the scientific study of the mind and behavior, examining how people think, feel, and act both individually and in groups. It bridges the gap between social science and biology by looking at brain function, emotional development, and social influence. Duration : 4 yrs   fees:30,000 INR";
                }

                else if(input.toLowerCase()=="contact"){
                    reply=" Office enquiry no:xxxxxxxxxx , Email id : xxxxxxxx@gmail.com";
                }

                else if(input.toLowerCase()=="timing"){
                    reply="Any Time Between 10:00AM to 6:00PM";
                }  
                else if(input.toLowerCase()=="bye"){
                    reply="Goodbye! have a great day ";
                }   

                else{
                    reply="Sorry I don't understand";
                }
                
                setTimeout(function(){
                chatbox.innerHTML += "<div class='message bot'><b>bot:</b>"+reply+"</div>";
                chatbox.scrollTop = chatbox.scrollHeight;
            },500);

            document.getElementById("userinput").value="";
        }
           
