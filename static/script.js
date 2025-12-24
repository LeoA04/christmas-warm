document.addEventListener('DOMContentLoaded', () => {
    const scrollWrapper = document.getElementById('scrollContainer');

    scrollWrapper.addEventListener('click', () => {
        // Toggle the 'open' class
        scrollWrapper.classList.toggle('open');
        
        // Optional: Play a sound effect here if desired
    });

    // Create Snowflakes
    setInterval(createSnowflake, 300);
});

function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.innerHTML = '❄';
    snowflake.style.position = 'fixed';
    snowflake.style.top = '-10px';
    snowflake.style.color = 'white';
    snowflake.style.opacity = Math.random();
    snowflake.style.fontSize = Math.random() * 10 + 10 + 'px';
    snowflake.style.left = Math.random() * 100 + 'vw';
    snowflake.style.animationDuration = Math.random() * 3 + 2 + 's';
    snowflake.style.pointerEvents = 'none';
    
    document.body.appendChild(snowflake);

    // Simple animation logic for snow falling
    const animation = snowflake.animate([
        { transform: 'translateY(0)' },
        { transform: 'translateY(100vh)' }
    ], {
        duration: Math.random() * 3000 + 3000,
        easing: 'linear'
    });

    animation.onfinish = () => snowflake.remove();
}