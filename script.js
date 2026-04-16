// ========================================
// CONFIGURAÇÃO DE LOGIN
// ========================================

// Credenciais de teste
const VALID_CREDENTIALS = {
    username: 'admin',
    password: '1234'
};

// Elementos do DOM
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const errorMessage = document.getElementById('errorMessage');
const successMessage = document.getElementById('successMessage');
const loginButton = loginForm.querySelector('.login-button');
const forgotPasswordLink = document.querySelector('.forgot-password');
const signupLink = document.querySelector('.signup-link');

// ========================================
// EVENT LISTENERS
// ========================================

// Submitir formulário
loginForm.addEventListener('submit', handleLogin);

// Links adicionais
forgotPasswordLink.addEventListener('click', handleForgotPassword);
signupLink.addEventListener('click', handleSignup);

// Enter nos inputs
usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') passwordInput.focus();
});

passwordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') loginForm.dispatchEvent(new Event('submit'));
});

// Limpar mensagens ao digitar
usernameInput.addEventListener('input', clearMessages);
passwordInput.addEventListener('input', clearMessages);

// ========================================
// FUNÇÃO PRINCIPAL DE LOGIN
// ========================================

function handleLogin(e) {
    e.preventDefault();

    // Limpar mensagens anteriores
    clearMessages();

    // Obter valores dos inputs
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    // Validar campos vazios
    if (!username || !password) {
        showError('Por favor, preencha todos os campos! 🎮');
        return;
    }

    // Validar campos mínimos
    if (username.length < 3) {
        showError('Usuário deve ter pelo menos 3 caracteres! ⚠️');
        return;
    }

    if (password.length < 4) {
        showError('Senha deve ter pelo menos 4 caracteres! ⚠️');
        return;
    }

    // Desabilitar botão durante o processo
    loginButton.disabled = true;
    loginButton.querySelector('.button-text').textContent = 'CONECTANDO...';

    // Simular delay de conexão (para efeito mais realista)
    setTimeout(() => {
        validateLogin(username, password);
    }, 800);
}

// ========================================
// VALIDAÇÃO DE CREDENCIAIS
// ========================================

function validateLogin(username, password) {
    // Validação simples
    if (username === VALID_CREDENTIALS.username && 
        password === VALID_CREDENTIALS.password) {
        
        // Login bem-sucedido
        showSuccess('✨ Bem-vindo à Arena! Entrando...', () => {
            // Redirecionar ou fazer algo após sucesso
            console.log('Login bem-sucedido! Usuário:', username);
            
            // Aqui você pode redirecionar para outra página
            // window.location.href = '/dashboard';
            
            // Ou apenas resetar o formulário
            setTimeout(() => {
                resetForm();
                loginButton.disabled = false;
                loginButton.querySelector('.button-text').textContent = 'ENTRAR NA ARENA';
            }, 2000);
        });
    } else {
        // Credenciais inválidas
        showError('Usuário ou senha incorretos! ❌');
        loginButton.disabled = false;
        loginButton.querySelector('.button-text').textContent = 'ENTRAR NA ARENA';
        
        // Efeito de shake ao errar
        shake(loginForm);
    }
}

// ========================================
// FUNÇÃO PARA MOSTRAR ERRO
// ========================================

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('visible');
    loginButton.disabled = false;
    loginButton.querySelector('.button-text').textContent = 'ENTRAR NA ARENA';
    
    // Animar o formulário
    shake(loginForm);
}

// ========================================
// FUNÇÃO PARA MOSTRAR SUCESSO
// ========================================

function showSuccess(message, callback) {
    successMessage.textContent = message;
    successMessage.classList.add('visible');
    
    // Animar o background do formulário
    loginForm.style.animation = 'none';
    setTimeout(() => {
        loginForm.style.animation = 'successPulse 0.6s ease-out';
    }, 10);

    // Chamar callback após 2 segundos
    if (callback) {
        setTimeout(callback, 2000);
    }
}

// ========================================
// FUNÇÃO PARA LIMPAR MENSAGENS
// ========================================

function clearMessages() {
    errorMessage.classList.remove('visible');
    successMessage.classList.remove('visible');
    setTimeout(() => {
        errorMessage.textContent = '';
        successMessage.textContent = '';
    }, 300);
}

// ========================================
// FUNÇÃO DE SHAKE ANIMATION
// ========================================

function shake(element) {
    element.style.animation = 'none';
    
    setTimeout(() => {
        element.style.animation = 'shake 0.5s ease-in-out';
    }, 10);
    
    setTimeout(() => {
        element.style.animation = '';
    }, 500);
}

// ========================================
// RESETAR FORMULÁRIO
// ========================================

function resetForm() {
    loginForm.reset();
    usernameInput.focus();
    successMessage.classList.remove('visible');
}

// ========================================
// HANDLERS PARA LINKS
// ========================================

function handleForgotPassword(e) {
    e.preventDefault();
    alert('🔑 Funcionalidade de recuperação de senha ainda em desenvolvimento!\n\nPara teste: use admin / 1234');
}

function handleSignup(e) {
    e.preventDefault();
    alert('📝 Página de registro ainda não implementada!\n\nPara teste: use admin / 1234');
}

// ========================================
// EFEITOS ADICIONAIS
// ========================================

// Adicionar efeito de focus na página
document.addEventListener('DOMContentLoaded', () => {
    // Auto-focus no primeiro input
    usernameInput.focus();

    // Efeito parallax suave no mouse
    document.addEventListener('mousemove', (e) => {
        const glowBalls = document.querySelectorAll('.glow-ball');
        const x = (window.innerWidth - e.clientX * 5) / 100;
        const y = (window.innerHeight - e.clientY * 5) / 100;

        glowBalls.forEach((ball, index) => {
            ball.style.transform = `translate(${x}px, ${y}px)`;
        });

        // Efeito de reflexo no container
        const loginBox = document.querySelector('.login-box');
        const xPercent = (e.clientX / window.innerWidth) * 100;
        const yPercent = (e.clientY / window.innerHeight) * 100;
        
        loginBox.style.backgroundPosition = `${xPercent}% ${yPercent}%`;
    });

    // Efeito de glow ao mover mouse sobre a caixa
    const loginBox = document.querySelector('.login-box');
    loginBox.addEventListener('mousemove', (e) => {
        const rect = loginBox.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        loginBox.style.setProperty('--mouse-x', `${x}px`);
        loginBox.style.setProperty('--mouse-y', `${y}px`);
    });

    // Efeito de digitação nos placeholders
    addTypewriterEffect();
});

// ========================================
// EFEITO TYPEWRITER OPCIONAL
// ========================================

function addTypewriterEffect() {
    // Efeito visual durante digitação
    [usernameInput, passwordInput].forEach(input => {
        input.addEventListener('input', function() {
            // Adicionar brilho extra ao digitar
            const parent = this.closest('.input-group');
            const line = parent.querySelector('.input-line');
            if (this.value.length > 0) {
                line.style.boxShadow = '0 0 20px rgba(0, 150, 255, 0.8), 0 0 30px rgba(188, 0, 255, 0.5)';
            }
        });
    });
}

// ========================================
// ANIMAÇÕES CSS DINÂMICAS
// ========================================

// Adicionar as animações que precisam estar no JS para sucesso
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
        20%, 40%, 60%, 80% { transform: translateX(5px); }
    }

    @keyframes successPulse {
        0% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.02);
            box-shadow: 
                0 0 40px rgba(0, 255, 0, 0.4),
                0 0 80px rgba(0, 200, 255, 0.3);
        }
        100% {
            transform: scale(1);
        }
    }

    @keyframes pulseGlow {
        0%, 100% {
            box-shadow: 
                0 0 40px rgba(0, 150, 255, 0.4),
                0 0 80px rgba(188, 0, 255, 0.2),
                inset 0 0 30px rgba(0, 200, 255, 0.1);
        }
        50% {
            box-shadow: 
                0 0 60px rgba(0, 150, 255, 0.6),
                0 0 100px rgba(188, 0, 255, 0.4),
                inset 0 0 40px rgba(0, 200, 255, 0.15);
        }
    }
`;
document.head.appendChild(style);

// ========================================
// CONSOLE LOG PARA TESTE
// ========================================

console.log('%c🎮 ARENA ELITE LOGIN 🎮', 'color: #00ffff; font-size: 16px; font-weight: bold;');
console.log('%cCredenciais de teste:', 'color: #00ff00; font-weight: bold;');
console.log('%cUsuário: admin', 'color: #ffff00;');
console.log('%cSenha: 1234', 'color: #ffff00;');
console.log('%cDesenvolvido com ❤️ para gamers', 'color: #ff00ff;');
