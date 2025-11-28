document.addEventListener('DOMContentLoaded', () => {
    const simulateBtn = document.getElementById('simulateBtn');
    const shirtPattern = document.getElementById('shirt-pattern');
    const currentEmotionText = document.getElementById('current-emotion');
    const neuralBg = document.getElementById('neuralCanvas');
    const tShirtPreview = document.querySelector('.t-shirt-preview');

    const states = [
        {
            name: 'Calm',
            color: '#2196F3',
            gradient: 'radial-gradient(circle at 50% 50%, rgba(33, 150, 243, 0.8) 0%, rgba(33, 150, 243, 0.2) 70%)',
            bgGradient: 'radial-gradient(circle at 50% 50%, rgba(33, 150, 243, 0.15) 0%, transparent 60%)',
            animation: 'pulse-calm 3s infinite ease-in-out'
        },
        {
            name: 'Excited',
            color: '#FF4081',
            gradient: 'linear-gradient(45deg, #FF4081 0%, #FF80AB 100%)',
            bgGradient: 'radial-gradient(circle at 50% 50%, rgba(255, 64, 129, 0.15) 0%, transparent 60%)',
            animation: 'pulse-excited 0.5s infinite alternate'
        },
        {
            name: 'Focused',
            color: '#FFD600',
            gradient: 'conic-gradient(from 0deg, #FFD600, #FFEA00, #FFD600)',
            bgGradient: 'radial-gradient(circle at 50% 50%, rgba(255, 214, 0, 0.15) 0%, transparent 60%)',
            animation: 'pulse-focused 2s infinite ease'
        }
    ];

    let currentStateIndex = -1;

    simulateBtn.addEventListener('click', () => {
        // Cycle through states
        currentStateIndex = (currentStateIndex + 1) % states.length;
        const state = states[currentStateIndex];

        // Update Text
        currentEmotionText.textContent = `${state.name} State`;
        currentEmotionText.style.borderColor = state.color;
        currentEmotionText.style.color = '#fff';
        
        // Update Shirt Pattern (Simulated by fill for now, could be complex SVG patterns)
        // For gradients in SVG, we'd typically need <defs>, but for simplicity we'll toggle classes or inline styles on a container if possible.
        // Since we are using a rect fill, we can't easily pass a CSS gradient string directly to the fill attribute if it's not a def.
        // Workaround: Update the DOM defs or just change the fill color for simple demo, 
        // OR use a div overlay for the pattern.
        // Let's try updating the fill to a solid color first for reliability, then maybe advanced.
        
        // Actually, let's use the CSS variables or classes to control the SVG fill if possible, 
        // but SVG fill doesn't accept CSS gradients directly without defs.
        // We will inject a dynamic gradient into the defs.
        
        updateGradientDef(state);

        // Update Background
        neuralBg.style.background = state.bgGradient;

        // Update Animation
        tShirtPreview.style.animation = state.animation;
    });

    function updateGradientDef(state) {
        // This is a simplified way to "simulate" the pattern change. 
        // In a real app, we might swap entire SVG patterns.
        // Here we will just create a new gradient ID or update the existing one.
        
        const svg = document.querySelector('.t-shirt-svg');
        let defs = svg.querySelector('defs');
        if (!defs) {
            defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
            svg.prepend(defs);
        }

        // Remove old gradient
        const oldGrad = document.getElementById('neural-gradient');
        if (oldGrad) oldGrad.remove();

        // Create new gradient based on state type
        let newGrad;
        if (state.name === 'Calm') {
            newGrad = document.createElementNS('http://www.w3.org/2000/svg', 'radialGradient');
            newGrad.id = 'neural-gradient';
            newGrad.innerHTML = `<stop offset="0%" stop-color="${state.color}" stop-opacity="0.8"/>
                                 <stop offset="100%" stop-color="#000" stop-opacity="0.2"/>`;
        } else if (state.name === 'Excited') {
            newGrad = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
            newGrad.id = 'neural-gradient';
            newGrad.setAttribute('x1', '0%');
            newGrad.setAttribute('y1', '0%');
            newGrad.setAttribute('x2', '100%');
            newGrad.setAttribute('y2', '100%');
            newGrad.innerHTML = `<stop offset="0%" stop-color="${state.color}" stop-opacity="1"/>
                                 <stop offset="100%" stop-color="#FF80AB" stop-opacity="1"/>`;
        } else {
            newGrad = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
            newGrad.id = 'neural-gradient';
            newGrad.innerHTML = `<stop offset="0%" stop-color="${state.color}" stop-opacity="1"/>
                                 <stop offset="50%" stop-color="#FFEA00" stop-opacity="1"/>
                                 <stop offset="100%" stop-color="${state.color}" stop-opacity="1"/>`;
        }
        
        defs.appendChild(newGrad);
        shirtPattern.setAttribute('fill', 'url(#neural-gradient)');
    }

    // Initialize with first state
    simulateBtn.click();
});
