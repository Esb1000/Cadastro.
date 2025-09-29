    <header>
        <div class="header-container">
            <div class="logo-container">
                <div class="logo">BC</div>
                <img src="" alt="Logotipo" class="logo-custom" id="customLogo">
                <div class="business-name" id="businessName">Barbearia Clássica</div>
            </div>
            <nav>
                <ul>
                    <li><a href="#home">Início</a></li>
                    <li><a href="#booking">Agendar</a></li>
                    <li><a href="#about">Sobre</a></li>
                    <li><a href="#contact">Contato</a></li>
                </ul>
            </nav>
            <!-- Botão invisível para acesso administrativo -->
            <button class="admin-access" id="adminAccess" title="Acesso Administrativo"></button>
        </div>
    </header>

    <!-- Banner - DINÂMICO -->
    <section class="banner" id="home">
        <div class="banner-content">
            <h1 id="bannerTitle">Estilo e Tradição em Cada Corte</h1>
            <p id="bannerDescription">Mais de 20 anos proporcionando os melhores cortes e experiências para nossos clientes</p>
            <a href="#booking" class="cta-button">Agendar Horário</a>
        </div>
    </section>

    <!-- Booking Section -->
    <section class="booking-section" id="booking">
        <h2 class="section-title">Agendar Serviço</h2>
        <div class="booking-container">
            <!-- Carousel - DINÂMICO -->
            <div class="carousel-container">
                <div class="carousel" id="serviceCarousel">
                    <!-- Slides serão carregados dinamicamente -->
                </div>
                
                <div class="carousel-controls">
                    <button class="carousel-btn" id="prevBtn"><i class="fas fa-chevron-left"></i></button>
                    <button class="carousel-btn" id="nextBtn"><i class="fas fa-chevron-right"></i></button>
                </div>
                
                <div class="carousel-indicators" id="carouselIndicators">
                    <!-- Indicators serão carregados dinamicamente -->
                </div>
            </div>
            
            <!-- Booking Form -->
            <form class="booking-form" id="bookingForm">
                <div class="form-group">
                    <label for="fullName">Nome Completo *</label>
                    <input type="text" id="fullName" name="fullName" required>
                </div>
                
                <div class="form-group">
                    <label for="date">Data *</label>
                    <input type="date" id="date" name="date" required>
                </div>
                
                <div class="form-group">
                    <label for="time">Horário *</label>
                    <input type="time" id="time" name="time" required>
                </div>
                
                <div class="form-group full-width">
                    <div class="services-selection">
                        <div class="services-title">Serviços Adicionais</div>
                        <div class="services-grid" id="servicesGrid">
                            <!-- Serviços serão carregados dinamicamente -->
                        </div>
                    </div>
                </div>
                
                <div class="total-section">
                    <div class="total-label">Total:</div>
                    <div class="total-value" id="totalValue">R$ 0,00</div>
                </div>
                
                <button type="submit" class="book-button">Agendar Agora</button>
            </form>
        </div>
    </section>

    <!-- Confirmation Modal -->
    <div class="modal" id="confirmationModal">
        <div class="modal-content">
            <div class="modal-header">
                <h3 class="modal-title">Confirmar Agendamento</h3>
                <button class="close-modal">&times;</button>
            </div>
            <div class="modal-body">
                <p class="modal-text">Seu agendamento foi realizado com sucesso! Escolha como deseja proceder:</p>
                
                <div class="payment-options">
                    <div class="payment-option" id="paymentOption">
                        <div class="payment-icon">
                            <i class="fas fa-credit-card"></i>
                        </div>
                        <div class="payment-info">
                            <div class="payment-title">Fazer Pagamento Online</div>
                            <div class="payment-desc">Pague agora e garanta seu horário</div>
                        </div>
                    </div>
                    
                    <div class="payment-option" id="receiptOption">
                        <div class="payment-icon">
                            <i class="fas fa-receipt"></i>
                        </div>
                        <div class="payment-info">
                            <div class="payment-title">Apresentar Comprovante</div>
                            <div class="payment-desc">Pague no local no dia do serviço</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="modal-btn cancel">Cancelar</button>
                <button class="modal-btn confirm" id="confirmBtn">Confirmar</button>
            </div>
        </div>
    </div>

    <!-- Footer - DINÂMICO -->
    <footer id="contact">
        <div class="footer-container">
            <div class="footer-section">
                <h3 id="footerBusinessName">Barbearia Clássica</h3>
                <p id="footerDescription">Mais de 20 anos proporcionando os melhores cortes e experiências para nossos clientes.</p>
                <div class="social-links">
                    <a href="#" class="social-icon"><i class="fab fa-facebook-f"></i></a>
                    <a href="#" class="social-icon"><i class="fab fa-instagram"></i></a>
                    <a href="#" class="social-icon"><i class="fab fa-twitter"></i></a>
                </div>
            </div>
            
            <div class="footer-section">
                <h3>Contato</h3>
                <p id="footerEmail">Email: contato@barbeariaclassica.com.br</p>
                <p id="footerPhone">Telefone: (11) 9999-9999</p>
                <p id="footerWhatsApp">WhatsApp: (11) 98888-8888</p>
            </div>
            
            <div class="footer-section">
                <h3>Endereço</h3>
                <p id="footerAddress">Rua das Flores, 123 - Centro</p>
                <p id="footerCity">São Paulo - SP</p>
                <p id="footerCEP">CEP: 01234-567</p>
            </div>
            
            <div class="footer-section">
                <h3>Informações</h3>
                <p id="footerCNPJ">CNPJ: 12.345.678/0001-90</p>
                <p>Horário de Funcionamento:</p>
                <p id="footerSchedule">Segunda a Sábado: 9h às 19h</p>
            </div>
        </div>
        
        <div class="copyright">
            <p>&copy; 2023 Barbearia Clássica. Todos os direitos reservados.</p>
        </div>
    </footer>

    <!-- Painel de Configuração -->
    <div class="config-panel" id="configPanel">
        <div class="config-container">
            <div class="config-header">
                <h1 class="config-title">CONFIGURAÇÃO DA BARBEARIA</h1>
                <p class="config-subtitle">Painel de controle para gerenciamento das configurações</p>
            </div>
            
            <div class="config-menu">
                <button class="config-menu-button" onclick="openConfigPanel('default-panel')">1 Configuração padrão</button>
                <button class="config-menu-button" onclick="openConfigPanel('foot-panel')">2 Configuração roda pé</button>
                <button class="config-menu-button" onclick="openConfigPanel('scheduling-panel')">3 Configuração agendamento</button>
                <button class="config-menu-button" onclick="openConfigPanel('security-panel')">4 Configuração segurança</button>
                <button class="config-menu-button" onclick="openConfigPanel('leads-panel')">5 agendados<span class="config-new-lead-badge" id="new-leads-count">0</span></button>
                <button class="config-menu-button" id="closeConfigPanel">Sair do Painel</button>
            </div>
        </div>
    </div>
    
    <!-- Painel de Configuração Padrão -->
    <div class="config-floating-panel" id="default-panel">
        <div class="config-panel-content">
            <div class="config-panel-header">
                <h2 class="config-panel-title">Configuração Padrão</h2>
                <button class="config-back-button" onclick="closeConfigPanel('default-panel')">Voltar</button>
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="store-name">Nome da Loja</label>
                <input type="text" id="store-name" class="config-input" placeholder="Ex: Barbearia do Zé">
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="banner-title">Título do Banner</label>
                <input type="text" id="banner-title" class="config-input" placeholder="Ex: Estilo e Tradição em Cada Corte">
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="banner-description">Descrição do Banner</label>
                <input type="text" id="banner-description" class="config-input" placeholder="Ex: Mais de 20 anos de experiência">
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="whatsapp">WhatsApp</label>
                <input type="text" id="whatsapp" class="config-input" placeholder="Ex: (11) 99999-9999">
            </div>
            
            <div class="config-form-group">
                <label class="config-label">Banner da Loja</label>
                <div class="config-upload-area" id="banner-upload-area">
                    <div class="config-upload-icon">📁</div>
                    <p class="config-upload-text">Clique para fazer upload da imagem do Banner</p>
                    <input type="file" id="banner-upload" accept="image/*" style="display: none;">
                </div>
            </div>
            
            <div class="config-form-group">
                <label class="config-label">Logotipo</label>
                <div class="config-upload-area" id="logo-upload-area">
                    <div class="config-upload-icon">📁</div>
                    <p class="config-upload-text">Clique para fazer upload da imagem do Logotipo</p>
                    <input type="file" id="logo-upload" accept="image/*" style="display: none;">
                </div>
            </div>
            
            <button class="config-submit-button" onclick="saveDefaultSettings()">Salvar Configurações</button>
        </div>
    </div>
    
    <!-- Painel de Configuração de Rodapé -->
    <div class="config-floating-panel" id="foot-panel">
        <div class="config-panel-content">
            <div class="config-panel-header">
                <h2 class="config-panel-title">Configuração de Rodapé</h2>
                <button class="config-back-button" onclick="closeConfigPanel('foot-panel')">Voltar</button>
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="gmail">Gmail</label>
                <input type="email" id="gmail" class="config-input" placeholder="Ex: contato@barbearia.com">
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="contact">Contato</label>
                <input type="text" id="contact" class="config-input" placeholder="Ex: (11) 3333-3333">
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="cnpj">CNPJ</label>
                <input type="text" id="cnpj" class="config-input" placeholder="Ex: 12.345.678/0001-90">
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="address">Endereço</label>
                <textarea id="address" class="config-textarea" placeholder="Ex: Rua das Flores, 123 - Centro - São Paulo/SP"></textarea>
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="optional-message">Mensagem Opcional</label>
                <textarea id="optional-message" class="config-textarea" placeholder="Mensagem opcional para o rodapé..."></textarea>
            </div>
            
            <button class="config-submit-button" onclick="saveFooterSettings()">Salvar Configurações</button>
        </div>
    </div>
    
    <!-- Painel de Configuração de Agendamento -->
    <div class="config-floating-panel" id="scheduling-panel">
        <div class="config-panel-content">
            <div class="config-panel-header">
                <h2 class="config-panel-title">Configuração de Agendamento</h2>
                <button class="config-back-button" onclick="closeConfigPanel('scheduling-panel')">Voltar</button>
            </div>
            
            <div class="config-form-group">
                <label class="config-label">Upload de Imagens dos Serviços</label>
                <div class="config-upload-area" id="multi-image-upload-area">
                    <div class="config-upload-icon">📁</div>
                    <p class="config-upload-text">Clique para fazer upload de imagens dos serviços</p>
                    <input type="file" id="multi-image-upload" accept="image/*" multiple style="display: none;">
                </div>
                
                <div class="config-multi-upload-area" id="uploaded-images-container">
                    <!-- Imagens carregadas aparecerão aqui -->
                </div>
            </div>
            
            <!-- Configuração dos Serviços -->
            <div class="config-service-config-section">
                <h3 style="margin-bottom: 15px; color: var(--accent);">Configuração dos Serviços</h3>
                
                <div class="config-form-group">
                    <label class="config-label">Selecione a imagem para configurar:</label>
                    <div class="config-image-selection" id="config-image-selection">
                        <!-- Miniaturas das imagens serão adicionadas aqui -->
                    </div>
                </div>
                
                <div class="config-form-group">
                    <label class="config-label" for="service-name">Nome do Serviço</label>
                    <input type="text" id="service-name" class="config-input" placeholder="Ex: Corte de Cabelo">
                </div>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                    <div class="config-form-group">
                        <label class="config-label" for="service-price">Preço (R$)</label>
                        <input type="number" id="service-price" class="config-input" step="0.01" placeholder="Ex: 25.00">
                    </div>
                    <div class="config-form-group">
                        <label class="config-label" for="service-duration">Tempo de Duração (minutos)</label>
                        <input type="number" id="service-duration" class="config-input" placeholder="Ex: 30">
                    </div>
                </div>
                
                <div class="config-form-group">
                    <label class="config-label" for="service-description">Descrição do Serviço</label>
                    <textarea id="service-description" class="config-textarea" placeholder="Descreva o serviço..."></textarea>
                </div>
                
                <button class="config-submit-button" onclick="saveServiceConfig()">Salvar Configuração do Serviço</button>
            </div>
            
            <h3 style="margin: 20px 0 10px; color: var(--accent);">Serviços Adicionais</h3>
            
            <div class="config-checkbox-group">
                <div class="config-checkbox-item">
                    <input type="checkbox" id="config-barba">
                    <label for="config-barba">Barba</label>
                </div>
                
                <div class="config-checkbox-item">
                    <input type="checkbox" id="config-barba-desenho">
                    <label for="config-barba-desenho">Barba com Desenho</label>
                </div>
                
                <div class="config-checkbox-item">
                    <input type="checkbox" id="config-sobrancelha">
                    <label for="config-sobrancelha">Sobrancelha</label>
                </div>
                
                <div class="config-checkbox-item">
                    <input type="checkbox" id="config-sobrancelha-desenho">
                    <label for="config-sobrancelha-desenho">Sobrancelha com Desenho</label>
                </div>
                
                <!-- NOVOS SERVIÇOS ADICIONADOS -->
                <div class="config-checkbox-item">
                    <input type="checkbox" id="config-luzes">
                    <label for="config-luzes">Luzes</label>
                </div>
                
                <div class="config-checkbox-item">
                    <input type="checkbox" id="config-pigmentacao">
                    <label for="config-pigmentacao">Pigmentação</label>
                </div>
                
                <div class="config-checkbox-item">
                    <input type="checkbox" id="config-relaxamento">
                    <label for="config-relaxamento">Relaxamento</label>
                </div>
                
                <div class="config-checkbox-item">
                    <input type="checkbox" id="config-hidratacao">
                    <label for="config-hidratacao">Hidratação</label>
                </div>
            </div>
            
            <button class="config-submit-button" onclick="saveServicesConfiguration()">Confirmar Configuração</button>
        </div>
    </div>
    
    <!-- Painel de Configuração de Segurança -->
    <div class="config-floating-panel" id="security-panel">
        <div class="config-panel-content">
            <div class="config-panel-header">
                <h2 class="config-panel-title">Configuração de Segurança</h2>
                <button class="config-back-button" onclick="closeConfigPanel('security-panel')">Voltar</button>
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="old-password">Senha Atual</label>
                <input type="password" id="old-password" class="config-input" placeholder="Digite sua senha atual">
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="new-password">Nova Senha</label>
                <input type="password" id="new-password" class="config-input" placeholder="Digite a nova senha">
            </div>
            
            <div class="config-form-group">
                <label class="config-label" for="repeat-password">Repetir Nova Senha</label>
                <input type="password" id="repeat-password" class="config-input" placeholder="Repita a nova senha">
            </div>
            
            <button class="config-submit-button" onclick="changePassword()">Alterar Senha</button>
        </div>
    </div>
    
    <!-- Painel de Leads -->
    <div class="config-floating-panel" id="leads-panel">
        <div class="config-panel-content">
            <div class="config-panel-header">
                <h2 class="config-panel-title">Leads - Agendamentos</h2>
                <button class="config-back-button" onclick="closeConfigPanel('leads-panel')">Voltar</button>
            </div>
            
            <div class="config-leads-list" id="config-leads-list">
                <!-- Leads serão adicionados dinamicamente aqui -->
            </div>
        </div>
    </div>
    
    <div class="config-notification" id="configNotification">Operação realizada com sucesso!</div>

    <script>
        // =============================================
        // VARIÁVEIS GLOBAIS PARA ARMAZENAR CONFIGURAÇÕES
        // =============================================
        
        let configData = {
            // Configurações padrão
            storeName: "",
            bannerTitle: "Estilo e Tradição em Cada Corte",
            bannerDescription: "Mais de 20 anos proporcionando os melhores cortes e experiências para nossos clientes",
            whatsapp: "",
            bannerImage: "",
            logoImage: "",
            
            // Configurações de rodapé
            email: "",
            phone: "",
            cnpj: "",
            address: "",
            optionalMessage: "",
            
            // Serviços configurados - AGORA VAZIO INICIALMENTE
            services: [],
            
            // Serviços adicionais - AGORA COM NOVOS SERVIÇOS
            additionalServices: [
                { id: 1, name: "Barba", price: 25.00, enabled: false },
                { id: 2, name: "Barba com Desenho", price: 35.00, enabled: false },
                { id: 3, name: "Sobrancelha", price: 15.00, enabled: false },
                { id: 4, name: "Sobrancelha com Desenho", price: 25.00, enabled: false },
                { id: 5, name: "Luzes", price: 80.00, enabled: false },
                { id: 6, name: "Pigmentação", price: 120.00, enabled: false },
                { id: 7, name: "Relaxamento", price: 60.00, enabled: false },
                { id: 8, name: "Hidratação", price: 40.00, enabled: false }
            ],
            
            // Leads/Agendamentos
            leads: []
        };

        // =============================================
        // CÓDIGO ORIGINAL DA BARBEARIA (ATUALIZADO)
        // =============================================
        
        document.addEventListener('DOMContentLoaded', function() {
            initializeBarbearia();
            initializeConfigPanel();
            loadConfigurations(); // Carrega as configurações salvas
        });

        function initializeBarbearia() {
            const carousel = document.getElementById('serviceCarousel');
            const indicators = document.getElementById('carouselIndicators');
            const servicesGrid = document.getElementById('servicesGrid');
            
            // Limpa conteúdo existente
            carousel.innerHTML = '';
            indicators.innerHTML = '';
            servicesGrid.innerHTML = '';
            
            // Carrega serviços do configData - SÓ SE HOUVER SERVIÇOS CONFIGURADOS
            if (configData.services.length > 0) {
                configData.services.forEach((service, index) => {
                    // Criar slide do carrossel
                    const slide = document.createElement('div');
                    slide.className = 'carousel-slide';
                    slide.innerHTML = `
                        <img src="${service.image}" alt="${service.name}" class="service-image">
                        <div class="service-info">
                            <div class="service-name">${service.name}</div>
                            <div class="service-details">
                                <div class="service-price">R$ ${service.price.toFixed(2)}</div>
                                <div class="service-time"><i class="far fa-clock"></i> ${service.duration}</div>
                            </div>
                        </div>
                    `;
                    carousel.appendChild(slide);
                    
                    // Criar indicador
                    const indicator = document.createElement('div');
                    indicator.className = `indicator ${index === 0 ? 'active' : ''}`;
                    indicator.dataset.index = index;
                    indicator.addEventListener('click', () => goToSlide(index));
                    indicators.appendChild(indicator);
                });
            } else {
                // Se não há serviços configurados, mostra mensagem
                carousel.innerHTML = '<div class="carousel-slide" style="text-align: center; padding: 50px;"><p>Nenhum serviço configurado</p></div>';
            }
            
            // Carrega serviços adicionais (APENAS OS HABILITADOS)
            configData.additionalServices.forEach(service => {
                if (service.enabled) {
                    const serviceOption = document.createElement('div');
                    serviceOption.className = 'service-option';
                    serviceOption.innerHTML = `
                        <input type="checkbox" id="service-${service.id}" name="services" value="${service.price}">
                        <label for="service-${service.id}">${service.name}</label>
                        <div class="service-option-price">R$ ${service.price.toFixed(2)}</div>
                    `;
                    servicesGrid.appendChild(serviceOption);
                    
                    // Adiciona evento para efeito visual
                    const checkbox = serviceOption.querySelector('input');
                    checkbox.addEventListener('change', function() {
                        if (this.checked) {
                            serviceOption.classList.add('selected');
                        } else {
                            serviceOption.classList.remove('selected');
                        }
                        updateTotal();
                    });
                }
            });
            
            // Atualiza banner e footer com configurações
            updatePublicPage();
            
            // Restante do código original do carrossel (MANUAL - sem auto-advance)
            let currentSlide = 0;
            const totalSlides = configData.services.length;
            
            function goToSlide(slideIndex) {
                if (totalSlides === 0) return;
                
                if (slideIndex < 0) slideIndex = totalSlides - 1;
                if (slideIndex >= totalSlides) slideIndex = 0;
                
                currentSlide = slideIndex;
                carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
                
                const indicators = document.querySelectorAll('.indicator');
                indicators.forEach((indicator, index) => {
                    indicator.classList.toggle('active', index === currentSlide);
                });
                
                // Atualiza o total quando muda de slide (considera o preço do serviço principal)
                updateTotal();
            }
            
            document.getElementById('prevBtn').addEventListener('click', () => goToSlide(currentSlide - 1));
            document.getElementById('nextBtn').addEventListener('click', () => goToSlide(currentSlide + 1));
            
            // Configurar data mínima para hoje
            const today = new Date().toISOString().split('T')[0];
            document.getElementById('date').min = today;
            
            // Modal functionality (código original)
            initializeModal();
        }

        function initializeModal() {
            const modal = document.getElementById('confirmationModal');
            const closeModalBtn = document.querySelector('.close-modal');
            const cancelBtn = document.querySelector('.modal-btn.cancel');
            const confirmBtn = document.getElementById('confirmBtn');
            const paymentOption = document.getElementById('paymentOption');
            const receiptOption = document.getElementById('receiptOption');
            let selectedOption = null;
            
            paymentOption.addEventListener('click', function() {
                paymentOption.classList.add('selected');
                receiptOption.classList.remove('selected');
                selectedOption = 'payment';
            });
            
            receiptOption.addEventListener('click', function() {
                receiptOption.classList.add('selected');
                paymentOption.classList.remove('selected');
                selectedOption = 'receipt';
            });
            
            const bookingForm = document.getElementById('bookingForm');
            bookingForm.addEventListener('submit', function(event) {
                event.preventDefault();
                
                const fullName = document.getElementById('fullName').value;
                const date = document.getElementById('date').value;
                const time = document.getElementById('time').value;
                
                if (!fullName || !date || !time) {
                    alert('Por favor, preencha todos os campos obrigatórios.');
                    return;
                }
                
                // Salva o lead
                saveLead(fullName, date, time);
                
                modal.style.display = 'flex';
                selectedOption = null;
                paymentOption.classList.remove('selected');
                receiptOption.classList.remove('selected');
            });
            
            function closeModal() {
                modal.style.display = 'none';
            }
            
            closeModalBtn.addEventListener('click', closeModal);
            cancelBtn.addEventListener('click', closeModal);
            
            confirmBtn.addEventListener('click', function() {
                if (!selectedOption) {
                    alert('Por favor, selecione uma opção de pagamento.');
                    return;
                }
                
                if (selectedOption === 'payment') {
                    window.location.href = 'https://exemplo.com/checkout';
                } else {
                    alert('Agendamento confirmado! Apresente o comprovante no dia do serviço.');
                    closeModal();
                    bookingForm.reset();
                    updateTotal();
                }
            });
            
            window.addEventListener('click', function(event) {
                if (event.target === modal) {
                    closeModal();
                }
            });
        }

        function updateTotal() {
            let total = 0;
            
            // Adiciona o preço do serviço principal (do carrossel)
            if (configData.services.length > 0) {
                const currentSlide = getCurrentSlide();
                if (currentSlide >= 0 && currentSlide < configData.services.length) {
                    total += configData.services[currentSlide].price;
                }
            }
            
            // Adiciona serviços adicionais selecionados
            const checkboxes = document.querySelectorAll('input[name="services"]:checked');
            checkboxes.forEach(checkbox => {
                total += parseFloat(checkbox.value);
            });
            
            document.getElementById('totalValue').textContent = `R$ ${total.toFixed(2)}`;
        }

        function getCurrentSlide() {
            const activeIndicator = document.querySelector('.indicator.active');
            if (activeIndicator) {
                return parseInt(activeIndicator.dataset.index);
            }
            return 0;
        }

        function updatePublicPage() {
            // Atualiza nome da loja no header
            document.getElementById('businessName').textContent = configData.storeName || "Barbearia Clássica";
            
            // Atualiza banner
            document.getElementById('bannerTitle').textContent = configData.bannerTitle;
            document.getElementById('bannerDescription').textContent = configData.bannerDescription;
            
            if (configData.bannerImage) {
                document.querySelector('.banner').style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url('${configData.bannerImage}')`;
            }
            
            // Atualiza logo
            if (configData.logoImage) {
                document.getElementById('customLogo').src = configData.logoImage;
                document.getElementById('customLogo').style.display = 'block';
                document.querySelector('.logo').style.display = 'none';
            }
            
            // Atualiza footer
            document.getElementById('footerBusinessName').textContent = configData.storeName || "Barbearia Clássica";
            document.getElementById('footerEmail').textContent = `Email: ${configData.email || "contato@barbearia.com"}`;
            document.getElementById('footerPhone').textContent = `Telefone: ${configData.phone || "(11) 9999-9999"}`;
            document.getElementById('footerWhatsApp').textContent = `WhatsApp: ${configData.whatsapp || "(11) 98888-8888"}`;
            
            if (configData.address) {
                const addressParts = configData.address.split(',');
                document.getElementById('footerAddress').textContent = addressParts[0] || configData.address;
                document.getElementById('footerCity').textContent = addressParts[1] || "";
                document.getElementById('footerCEP').textContent = addressParts[2] || "";
            }
            
            document.getElementById('footerCNPJ').textContent = `CNPJ: ${configData.cnpj || "12.345.678/0001-90"}`;
        }

        // =============================================
        // CÓDIGO DO PAINEL DE CONFIGURAÇÃO (CORRIGIDO)
        // =============================================
        
        function initializeConfigPanel() {
            // Botão ADM invisível
            document.getElementById('adminAccess').addEventListener('click', function() {
                const password = prompt('Digite a senha de administrador:');
                if (password === 'ADM') {
                    document.getElementById('configPanel').style.display = 'flex';
                    loadConfigToForm(); // Carrega configurações atuais para o formulário
                } else {
                    alert('Senha incorreta!');
                }
            });
            
            document.getElementById('closeConfigPanel').addEventListener('click', function() {
                document.getElementById('configPanel').style.display = 'none';
            });
            
            // Configura upload de imagens
            setupImageUploads();
        }

        function openConfigPanel(panelId) {
            document.getElementById(panelId).style.display = 'flex';
            if (panelId === 'scheduling-panel') {
                initializeServicesConfig();
            }
            if (panelId === 'leads-panel') {
                updateLeadsList();
            }
        }

        function closeConfigPanel(panelId) {
            document.getElementById(panelId).style.display = 'none';
        }

        function loadConfigToForm() {
            // Carrega dados para o formulário de configuração
            document.getElementById('store-name').value = configData.storeName;
            document.getElementById('banner-title').value = configData.bannerTitle;
            document.getElementById('banner-description').value = configData.bannerDescription;
            document.getElementById('whatsapp').value = configData.whatsapp;
            document.getElementById('gmail').value = configData.email;
            document.getElementById('contact').value = configData.phone;
            document.getElementById('cnpj').value = configData.cnpj;
            document.getElementById('address').value = configData.address;
            document.getElementById('optional-message').value = configData.optionalMessage;
            
            // Carrega checkboxes de serviços adicionais (INCLUINDO OS NOVOS)
            document.getElementById('config-barba').checked = configData.additionalServices[0].enabled;
            document.getElementById('config-barba-desenho').checked = configData.additionalServices[1].enabled;
            document.getElementById('config-sobrancelha').checked = configData.additionalServices[2].enabled;
            document.getElementById('config-sobrancelha-desenho').checked = configData.additionalServices[3].enabled;
            document.getElementById('config-luzes').checked = configData.additionalServices[4].enabled;
            document.getElementById('config-pigmentacao').checked = configData.additionalServices[5].enabled;
            document.getElementById('config-relaxamento').checked = configData.additionalServices[6].enabled;
            document.getElementById('config-hidratacao').checked = configData.additionalServices[7].enabled;
        }

        function saveDefaultSettings() {
            // Salva configurações padrão
            configData.storeName = document.getElementById('store-name').value;
            configData.bannerTitle = document.getElementById('banner-title').value;
            configData.bannerDescription = document.getElementById('banner-description').value;
            configData.whatsapp = document.getElementById('whatsapp').value;
            
            // Atualiza a página pública imediatamente
            updatePublicPage();
            saveConfigurations();
            
            showConfigNotification('Configurações padrão salvas com sucesso!');
            setTimeout(() => closeConfigPanel('default-panel'), 1000);
        }

        function saveFooterSettings() {
            // Salva configurações de rodapé
            configData.email = document.getElementById('gmail').value;
            configData.phone = document.getElementById('contact').value;
            configData.cnpj = document.getElementById('cnpj').value;
            configData.address = document.getElementById('address').value;
            configData.optionalMessage = document.getElementById('optional-message').value;
            
            // Atualiza a página pública imediatamente
            updatePublicPage();
            saveConfigurations();
            
            showConfigNotification('Configurações de rodapé salvas com sucesso!');
            setTimeout(() => closeConfigPanel('foot-panel'), 1000);
        }

        function saveServicesConfiguration() {
            // Salva serviços adicionais (INCLUINDO OS NOVOS)
            configData.additionalServices[0].enabled = document.getElementById('config-barba').checked;
            configData.additionalServices[1].enabled = document.getElementById('config-barba-desenho').checked;
            configData.additionalServices[2].enabled = document.getElementById('config-sobrancelha').checked;
            configData.additionalServices[3].enabled = document.getElementById('config-sobrancelha-desenho').checked;
            configData.additionalServices[4].enabled = document.getElementById('config-luzes').checked;
            configData.additionalServices[5].enabled = document.getElementById('config-pigmentacao').checked;
            configData.additionalServices[6].enabled = document.getElementById('config-relaxamento').checked;
            configData.additionalServices[7].enabled = document.getElementById('config-hidratacao').checked;
            
            // Recarrega a página pública
            initializeBarbearia();
            saveConfigurations();
            
            showConfigNotification('Configuração de agendamento salva com sucesso!');
            setTimeout(() => closeConfigPanel('scheduling-panel'), 1000);
        }

        function showConfigNotification(message) {
            const notification = document.getElementById('configNotification');
            notification.textContent = message;
            notification.style.display = 'block';
            setTimeout(() => {
                notification.style.display = 'none';
            }, 3000);
        }

        // =============================================
        // FUNÇÕES DE UPLOAD DE IMAGENS E SERVIÇOS
        // =============================================
        
        let uploadedServiceImages = [];
        let selectedServiceImageId = null;

        function setupImageUploads() {
            // Configura upload do banner
            const bannerUpload = document.getElementById('banner-upload');
            const bannerUploadArea = document.getElementById('banner-upload-area');
            
            bannerUploadArea.addEventListener('click', function() {
                bannerUpload.click();
            });
            
            bannerUpload.addEventListener('change', function(e) {
                if (this.files && this.files[0]) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        configData.bannerImage = e.target.result;
                        bannerUploadArea.innerHTML = `
                            <div class="config-upload-icon">✅</div>
                            <p class="config-upload-text">Banner carregado com sucesso!</p>
                            <img src="${e.target.result}" style="max-width: 100px; max-height: 100px; margin-top: 10px; border-radius: 5px;">
                        `;
                        updatePublicPage();
                        saveConfigurations();
                    };
                    reader.readAsDataURL(this.files[0]);
                }
            });
            
            // Configura upload do logo
            const logoUpload = document.getElementById('logo-upload');
            const logoUploadArea = document.getElementById('logo-upload-area');
            
            logoUploadArea.addEventListener('click', function() {
                logoUpload.click();
            });
            
            logoUpload.addEventListener('change', function(e) {
                if (this.files && this.files[0]) {
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        configData.logoImage = e.target.result;
                        logoUploadArea.innerHTML = `
                            <div class="config-upload-icon">✅</div>
                            <p class="config-upload-text">Logotipo carregado com sucesso!</p>
                            <img src="${e.target.result}" style="max-width: 100px; max-height: 100px; margin-top: 10px; border-radius: 5px;">
                        `;
                        updatePublicPage();
                        saveConfigurations();
                    };
                    reader.readAsDataURL(this.files[0]);
                }
            });
            
            // Configura upload de múltiplas imagens para serviços
            const multiImageUpload = document.getElementById('multi-image-upload');
            const multiImageUploadArea = document.getElementById('multi-image-upload-area');
            
            multiImageUploadArea.addEventListener('click', function() {
                multiImageUpload.click();
            });
            
            multiImageUpload.addEventListener('change', function(e) {
                if (this.files && this.files.length > 0) {
                    for (let i = 0; i < this.files.length; i++) {
                        const file = this.files[i];
                        const reader = new FileReader();
                        
                        reader.onload = function(e) {
                            const imageId = 'service-image-' + Date.now() + '-' + i;
                            uploadedServiceImages.push({
                                id: imageId,
                                src: e.target.result,
                                name: 'Novo Serviço',
                                price: 0,
                                duration: '30 min',
                                description: ''
                            });
                            
                            // Adiciona a imagem ao container
                            const uploadedImagesContainer = document.getElementById('uploaded-images-container');
                            const imageElement = document.createElement('div');
                            imageElement.className = 'config-uploaded-image';
                            imageElement.innerHTML = `
                                <img src="${e.target.result}" alt="Serviço">
                                <button class="config-remove-image" onclick="removeServiceImage('${imageId}')">×</button>
                            `;
                            uploadedImagesContainer.appendChild(imageElement);
                            
                            // Atualiza a seleção de imagens
                            updateServiceImageSelection();
                            
                            // Seleciona automaticamente a primeira imagem
                            if (uploadedServiceImages.length === 1) {
                                selectServiceImage(imageId);
                            }
                        };
                        reader.readAsDataURL(file);
                    }
                    
                    // Limpa o input para permitir novos uploads
                    this.value = '';
                }
            });
        }

        function initializeServicesConfig() {
            // Inicializa com as imagens já carregadas
            updateServiceImageSelection();
        }

        function updateServiceImageSelection() {
            const imageSelection = document.getElementById('config-image-selection');
            imageSelection.innerHTML = '';
            
            uploadedServiceImages.forEach(img => {
                const thumbnail = document.createElement('img');
                thumbnail.className = 'config-image-thumbnail';
                if (img.id === selectedServiceImageId) {
                    thumbnail.classList.add('selected');
                }
                thumbnail.src = img.src;
                thumbnail.alt = img.name;
                thumbnail.onclick = () => selectServiceImage(img.id);
                
                imageSelection.appendChild(thumbnail);
            });
        }

        function selectServiceImage(imageId) {
            selectedServiceImageId = imageId;
            updateServiceImageSelection();
            
            // Preenche os campos com os dados da imagem selecionada
            const image = uploadedServiceImages.find(img => img.id === imageId);
            if (image) {
                document.getElementById('service-name').value = image.name;
                document.getElementById('service-price').value = image.price;
                document.getElementById('service-duration').value = image.duration.replace(' min', '');
                document.getElementById('service-description').value = image.description;
            }
        }

        function removeServiceImage(imageId) {
            // Remove a imagem do array
            uploadedServiceImages = uploadedServiceImages.filter(img => img.id !== imageId);
            
            // Remove o elemento do DOM
            const imageElements = document.querySelectorAll('.config-uploaded-image');
            imageElements.forEach(element => {
                if (element.querySelector(`button[onclick="removeServiceImage('${imageId}')"]`)) {
                    element.remove();
                }
            });
            
            // Atualiza a seleção de imagens
            updateServiceImageSelection();
            
            // Se a imagem removida era a selecionada, seleciona a primeira disponível
            if (selectedServiceImageId === imageId) {
                if (uploadedServiceImages.length > 0) {
                    selectServiceImage(uploadedServiceImages[0].id);
                } else {
                    // Limpa os campos se não houver imagens
                    clearServiceConfig();
                    selectedServiceImageId = null;
                }
            }
        }

        function saveServiceConfig() {
            if (!selectedServiceImageId) {
                showConfigNotification('Selecione uma imagem primeiro', 'error');
                return;
            }
            
            const name = document.getElementById('service-name').value;
            const price = parseFloat(document.getElementById('service-price').value);
            const duration = document.getElementById('service-duration').value;
            const description = document.getElementById('service-description').value;
            
            if (!name || isNaN(price) || !duration) {
                showConfigNotification('Preencha nome, preço e duração do serviço', 'error');
                return;
            }
            
            // Atualiza os dados da imagem
            const imageIndex = uploadedServiceImages.findIndex(img => img.id === selectedServiceImageId);
            if (imageIndex !== -1) {
                uploadedServiceImages[imageIndex].name = name;
                uploadedServiceImages[imageIndex].price = price;
                uploadedServiceImages[imageIndex].duration = duration + ' min';
                uploadedServiceImages[imageIndex].description = description;
            }
            
            // Atualiza os serviços no configData
            configData.services = uploadedServiceImages.map(img => ({
                id: img.id,
                name: img.name,
                price: img.price,
                duration: img.duration,
                description: img.description,
                image: img.src
            }));
            
            // Recarrega a página pública
            initializeBarbearia();
            saveConfigurations();
            
            showConfigNotification('Configuração do serviço salva com sucesso!');
        }

        function clearServiceConfig() {
            document.getElementById('service-name').value = '';
            document.getElementById('service-price').value = '';
            document.getElementById('service-duration').value = '';
            document.getElementById('service-description').value = '';
        }

        // =============================================
        // FUNÇÕES DE LEADS/AGENDAMENTOS
        // =============================================
        
        function saveLead(fullName, date, time) {
            const selectedServices = [];
            const checkboxes = document.querySelectorAll('input[name="services"]:checked');
            checkboxes.forEach(checkbox => {
                const serviceId = parseInt(checkbox.id.replace('service-', ''));
                const service = configData.additionalServices.find(s => s.id === serviceId);
                if (service) {
                    selectedServices.push(service.name);
                }
            });
            
            // Adiciona o serviço principal
            const currentSlide = getCurrentSlide();
            if (currentSlide >= 0 && currentSlide < configData.services.length) {
                selectedServices.unshift(configData.services[currentSlide].name);
            }
            
            const lead = {
                id: Date.now(),
                clientName: fullName,
                serviceDate: date,
                serviceTime: time,
                selectedServices: selectedServices,
                total: document.getElementById('totalValue').textContent,
                timestamp: new Date().toLocaleString('pt-BR')
            };
            
            configData.leads.push(lead);
            saveConfigurations();
            
            // Atualiza contador de novos leads
            updateLeadsBadge();
        }

        function updateLeadsList() {
            const leadsList = document.getElementById('config-leads-list');
            leadsList.innerHTML = '';
            
            if (configData.leads.length === 0) {
                leadsList.innerHTML = '<p style="text-align: center; color: #666;">Nenhum agendamento encontrado.</p>';
                return;
            }
            
            // Ordena leads por data (mais recentes primeiro)
            const sortedLeads = [...configData.leads].sort((a, b) => b.id - a.id);
            
            sortedLeads.forEach(lead => {
                const leadItem = document.createElement('div');
                leadItem.className = 'config-lead-item';
                leadItem.innerHTML = `
                    <div class="config-lead-info">
                        <h4>${lead.clientName}</h4>
                        <p><strong>Data:</strong> ${formatDate(lead.serviceDate)}</p>
                        <p><strong>Horário:</strong> ${lead.serviceTime}</p>
                        <p><strong>Serviços:</strong> ${lead.selectedServices.join(', ') || 'Nenhum serviço'}</p>
                        <p><strong>Total:</strong> ${lead.total}</p>
                        <p><strong>Agendado em:</strong> ${lead.timestamp}</p>
                    </div>
                    <button class="config-delete-button" onclick="deleteLead(${lead.id})">Excluir</button>
                `;
                
                leadsList.appendChild(leadItem);
            });
        }

        function deleteLead(leadId) {
            configData.leads = configData.leads.filter(lead => lead.id !== leadId);
            saveConfigurations();
            updateLeadsList();
            showConfigNotification('Agendamento excluído com sucesso!');
        }

        function updateLeadsBadge() {
            const badge = document.getElementById('new-leads-count');
            badge.textContent = configData.leads.length;
        }

        function formatDate(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString('pt-BR');
        }

        // =============================================
        // FUNÇÕES DE PERSISTÊNCIA (LOCALSTORAGE)
        // =============================================
        
        function loadConfigurations() {
            const savedConfig = localStorage.getItem('barbeariaConfig');
            if (savedConfig) {
                const parsedConfig = JSON.parse(savedConfig);
                // Mescla as configurações salvas com as padrão
                configData = { ...configData, ...parsedConfig };
                
                // Carrega as imagens de serviços
                if (parsedConfig.services) {
                    uploadedServiceImages = parsedConfig.services.map(service => ({
                        id: service.id,
                        src: service.image,
                        name: service.name,
                        price: service.price,
                        duration: service.duration,
                        description: service.description || ''
                    }));
                }
            }
            initializeBarbearia();
            updateLeadsBadge();
        }

        function saveConfigurations() {
            localStorage.setItem('barbeariaConfig', JSON.stringify(configData));
        }

        // =============================================
        // OUTRAS FUNÇÕES DO PAINEL
        // =============================================
        
        function changePassword() {
            const oldPassword = document.getElementById('old-password').value;
            const newPassword = document.getElementById('new-password').value;
            const repeatPassword = document.getElementById('repeat-password').value;
            
            if (!oldPassword || !newPassword || !repeatPassword) {
                showConfigNotification('Por favor, preencha todos os campos', 'error');
                return;
            }
            
            if (newPassword !== repeatPassword) {
                showConfigNotification('As senhas não coincidem', 'error');
                return;
            }
            
            showConfigNotification('Senha alterada com sucesso!');
            setTimeout(() => closeConfigPanel('security-panel'), 1000);
        }

        // Fecha painéis ao clicar fora
        window.addEventListener('click', function(event) {
            const panels = document.querySelectorAll('.config-floating-panel');
            panels.forEach(panel => {
                if (event.target === panel) {
                    panel.style.display = 'none';
                }
            });
            
            const mainPanel = document.getElementById('configPanel');
            if (event.target === mainPanel) {
                mainPanel.style.display = 'none';
            }
        });

        // Adiciona event listeners para checkboxes de serviços
        document.addEventListener('change', function(e) {
            if (e.target.name === 'services') {
                updateTotal();
            }
        });
    </script>
</body>
</html>