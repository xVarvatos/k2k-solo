document.addEventListener("DOMContentLoaded", () => {
    
    // Helper function to handle smooth scrolling
    const scrollToTarget = (targetSelector) => {
        const targetElement = document.querySelector(targetSelector);
        if (targetElement) {
            targetElement.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }
    };

    // 1. Top Navigation Links (How It Works, Smart Detours, Our Impact)
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault(); // Stop the default jumpy behavior
            const linkText = link.textContent.trim();
            
            // Route the click to the correct section ID we built yesterday
            if (linkText === "How It Works") {
                scrollToTarget('#process-section');
            } else if (linkText === "Smart Detours") {
                scrollToTarget('#scenic-route-section');
            } else if (linkText === "Our Impact") {
                scrollToTarget('#impact-purpose-section');
            }
        });
    });

    // 2. "Plan Responsibly" & "Build My Journey" Buttons
    const planResponsiblyBtn = document.querySelector('.nav-btn-white');
    const buildMyJourneyBtn = document.querySelector('.btn-primary');
    
    const scrollToPlanner = (e) => {
        e.preventDefault();
        // Scrolls down to the white search/input box
        scrollToTarget('.search-section-wrapper'); 
    };

    if (planResponsiblyBtn) {
        planResponsiblyBtn.addEventListener('click', scrollToPlanner);
    }
    if (buildMyJourneyBtn) {
        buildMyJourneyBtn.addEventListener('click', scrollToPlanner);
    }

    // 3. "Explore Hidden Gems" Button (Placeholder for later)
    const exploreGemsBtn = document.querySelector('.btn-secondary');
    if (exploreGemsBtn) {
        exploreGemsBtn.addEventListener('click', (e) => {
            e.preventDefault();
            console.log("Explore Hidden Gems clicked - We will build this logic later!");
        });
    }

    // Select the Build Journey button and inputs
    const buildBtn = document.querySelector('.btn-build-journey');

    if (buildBtn) {
        buildBtn.addEventListener('click', async (e) => {
            e.preventDefault(); // Stop default scroll behavior assigned earlier
            
            // 1. Capture user inputs
            const destination = document.getElementById('destination').value;
            const startDate = document.getElementById('start-date').value;
            const endDate = document.getElementById('end-date').value;
            const travelers = document.getElementById('travelers').value;
            const budget = document.getElementById('budget').value;

            if (!destination) {
                alert("Please enter a destination to begin.");
                return;
            }

            // 2. UI Loading State
            const originalText = buildBtn.textContent;
            buildBtn.textContent = "Generating... ⏳";
            buildBtn.style.opacity = "0.7";

            try {
                // 1. Send data to your Python backend
                const response = await fetch('http://localhost:8000/api/generate-itinerary', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ destination, startDate, endDate, travelers, budget })
                });

                if (!response.ok) {
                    throw new Error("Failed to generate itinerary. Please try again.");
                }

                const data = await response.json();
                
                // 2. Parse the Markdown and reveal the UI box
                const resultContainer = document.getElementById('itinerary-result-container');
                const resultContent = document.getElementById('itinerary-result-content');
                
                resultContent.innerHTML = marked.parse(data.itinerary);
                resultContainer.style.display = 'block';
                
                // 3. Smoothly scroll the webpage down to the result
                resultContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
                
            } catch (error) {
                // Keep this alert! It tells the user if the server crashed.
                console.error(error);
                alert("Error connecting to the AI planner: " + error.message);
            } finally {
                // Reset the button text back to normal
                buildBtn.textContent = originalText;
                buildBtn.style.opacity = "1";
            }
        });
    }

});