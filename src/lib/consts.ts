// export const defaultHTML = `<!DOCTYPE html>
// <html>
//   <head>
//     <title>My app</title>
//     <meta name="viewport" content="width=device-width, initial-scale=1.0" />
//     <meta charset="utf-8">
//     <script src="https://cdn.tailwindcss.com"></script>
//   </head>
//   <body class="flex justify-center items-center h-screen overflow-hidden bg-white font-sans text-center px-6">
//     <div class="w-full">
//       <h1 class="text-4xl lg:text-6xl font-bold font-sans">
//         <span class="text-2xl lg:text-4xl text-gray-400 block font-medium">I'm ready to make funnel for you,</span>
//         Ask me anything.
//       </h1>
//     </div>
//       <img src="https://enzostvs-deepsite.hf.space/arrow.svg" class="absolute bottom-8 left-0 w-[100px] transform rotate-[30deg]" />
//     <script></script>
//   </body>
// </html>
// `;
export const defaultHTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI Funnel Builder</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Inter', sans-serif;
        }
        
        body {
            background: linear-gradient(135deg, #0f172a 0%, #1e1a2f 100%);
            color: #f8fafc;
            overflow: hidden;
            height: 100vh;
        }
        
        .glass {
            background: rgba(255, 255, 255, 0.05);
            backdrop-filter: blur(12px);
            border: 1px solid rgba(255, 255, 255, 0.08);
        }
        
        .gradient-text {
            background: linear-gradient(90deg, #8b5cf6, #3b82f6);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .typing {
            overflow: hidden;
            border-right: 2px solid #8b5cf6;
            white-space: nowrap;
            animation: typing 3.5s steps(40, end), blink-caret 0.75s step-end infinite;
        }
        
        @keyframes typing {
            from { width: 0 }
            to { width: 100% }
        }
        
        @keyframes blink-caret {
            from, to { border-color: transparent }
            50% { border-color: #8b5cf6 }
        }
        
        .hover-lift {
            transition: all 0.3s ease;
        }
        
        .hover-lift:hover {
            transform: translateY(-5px);
        }
        
        .particle {
            position: absolute;
            border-radius: 50%;
            background: rgba(139, 92, 246, 0.15);
            animation: particle-float 20s infinite linear;
        }
        
        @keyframes particle-float {
            0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
            10% { opacity: 0.7; }
            90% { opacity: 0.7; }
            100% { transform: translateY(-100px) rotate(360deg); opacity: 0; }
        }
        
        .neon-border {
            border: 1px solid rgba(139, 92, 246, 0.3);
            box-shadow: 0 0 15px rgba(139, 92, 246, 0.2), inset 0 0 15px rgba(139, 92, 246, 0.1);
        }
        
        .fade-in {
            animation: fadeIn 1.5s ease-in-out;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
    </style>
</head>
<body class="flex justify-center items-center px-6">
    <!-- Background Particles -->
    <div id="particles-container"></div>
    
    <!-- Main Content -->
    <div class="w-full max-w-5xl text-center z-10">
        <!-- Main Heading -->
        <div class="mb-12 fade-in">
            <h1 class="text-4xl md:text-6xl font-bold mb-6">
                <span class="block text-gray-300 text-2xl md:text-4xl font-medium mb-4">I'm ready to make funnel for you,</span>
                <span class="gradient-text typing">Ask me anything.</span>
            </h1>
            
            <p class="text-lg text-gray-400 max-w-2xl mx-auto mt-6">
                Describe your business goals and I'll create a high-converting funnel tailored to your needs.
            </p>
        </div>
    
    <script>
        // Create floating particles
        function createParticles() {
            const container = document.getElementById('particles-container');
            const colors = [
                'rgba(139, 92, 246, 0.15)', 
                'rgba(59, 130, 246, 0.15)', 
                'rgba(6, 182, 212, 0.15)'
            ];
            
            for (let i = 0; i < 15; i++) {
                const particle = document.createElement('div');
                particle.classList.add('particle');
                
                // Random properties
                const size = Math.random() * 20 + 5;
                const left = Math.random() * 100;
                const animationDuration = Math.random() * 20 + 15;
                const color = colors[Math.floor(Math.random() * colors.length)];
                
                particle.style.width = \`\${size}px\`;
                particle.style.height = \`\${size}px\`;
                particle.style.left = \`\${left}vw\`;
                particle.style.animationDuration = \`\${animationDuration}s\`;
                particle.style.background = color;
                particle.style.animationDelay = \`\${Math.random() * 10}s\`;
                
                container.appendChild(particle);
            }
        }
        
        // Initialize particles
        document.addEventListener('DOMContentLoaded', function() {
            createParticles();
            
            // Add hover effect to feature cards
            const featureCards = document.querySelectorAll('.hover-lift');
            featureCards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.classList.add('neon-border');
                });
                
                card.addEventListener('mouseleave', function() {
                    this.classList.remove('neon-border');
                });
            });
            
            // Simulate typing animation completion
            const typingElement = document.querySelector('.typing');
            setTimeout(() => {
                typingElement.style.borderRight = 'none';
            }, 3500);
        });
    </script>
</body>
</html>
`;
