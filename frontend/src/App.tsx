import { highlights } from './data/mockData';

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur-md border-b border-primary/10 px-6 lg:px-20 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3 text-primary">
        <span className="material-symbols-outlined text-3xl">local_pizza</span>
        <h1 className="text-xl font-extrabold tracking-tight">Pizzaria Seu Lima</h1>
      </div>
      <nav className="hidden md:flex items-center gap-8 text-primary/80 font-medium text-sm">
        <a className="hover:text-primary transition-colors" href="#rodizio">Rodízio</a>
        <a className="hover:text-primary transition-colors" href="#menu">Cardápio</a>
        <a className="hover:text-primary transition-colors" href="#reserva">Reservas</a>
        <a className="hover:text-primary transition-colors" href="#contato">Contato</a>
      </nav>
      <button className="bg-primary text-white px-6 py-2 rounded-full font-bold text-sm hover:opacity-90 transition-opacity">
        Reservar
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-[80vh] flex flex-col items-center justify-center text-center px-4 bg-cream overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-primary blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-primary blur-3xl"></div>
      </div>
      <div className="relative z-10 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-8xl font-black text-primary leading-none mb-4">
          Pizzaria <br /> Seu Lima
        </h1>
        <p className="text-lg md:text-2xl text-primary/70 font-medium mb-12">
          Pizzas e massas em fartura, feitas com tradição.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a className="flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform" href="#reserva">
            <span className="material-symbols-outlined text-xl">event_available</span>
            Faça a sua reserva
          </a>
          <a className="flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-bold shadow-sm hover:scale-105 transition-transform border border-primary/5" href="#menu">
            <span className="material-symbols-outlined text-xl">menu_book</span>
            Cardápio
          </a>
          <a className="flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-bold shadow-sm hover:scale-105 transition-transform border border-primary/5" href="#local">
            <span className="material-symbols-outlined text-xl">location_on</span>
            Nossa localização
          </a>
        </div>
      </div>
      <div className="mt-16 w-full max-w-5xl rounded-xl overflow-hidden shadow-2xl border-4 border-white">
        <img alt="Pizza artesanal" className="w-full h-96 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBZTn7ZWIPBIjUoHjcm6q8MLOhQ0gjnKmrlEt1zvf5c_4pwGH9DT8PFzdHuRzjGH6fz0RT8UWu9QABXq8A3eScP_6OOpRgatwDU4HpdMNcn879hSEPa3XxyERLs0MtOerVsnpLprVWDuSNr-bcuWy9dbq_M9Hb1isBIkQyq_K3HgihtRgzDcsdEOVHlhbIwbC49JkLkh26FjuMs6OR_awGoBX4N6TH8XUhscIys7S-FcGoYOB77HLcuwfs1iHwpCmMDgjVm3gUVT0" />
      </div>
    </section>
  );
}

function Rodizio() {
  return (
    <section className="bg-forest py-24 px-6 lg:px-20 text-white overflow-hidden" id="rodizio">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="inline-block bg-primary/40 text-cream px-4 py-1 rounded-full text-sm font-bold mb-6 tracking-widest uppercase">Experiência Completa</span>
          <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">O Melhor Rodízio da Região</h2>
          <p className="text-lg text-cream/80 mb-8 leading-relaxed">
            Nossa seleção premium conta com mais de 40 sabores de pizzas doces e salgadas, acompanhadas de massas frescas, batata frita crocante e o clássico frango a passarinho.
          </p>
          <div className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-cream/10 flex items-center justify-center mb-2">
                <span className="material-symbols-outlined text-3xl">restaurant</span>
              </div>
              <span className="text-xs font-bold uppercase tracking-tighter">Massas</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-cream/10 flex items-center justify-center mb-2">
                <span className="material-symbols-outlined text-3xl">local_pizza</span>
              </div>
              <span className="text-xs font-bold uppercase tracking-tighter">Pizzas</span>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-cream/10 flex items-center justify-center mb-2">
                <span className="material-symbols-outlined text-3xl">lunch_dining</span>
              </div>
              <span className="text-xs font-bold uppercase tracking-tighter">Petiscos</span>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="ticket-cutout bg-ticket p-8 md:p-12 rounded-xl text-primary shadow-2xl transform rotate-2">
            <div className="border-2 border-dashed border-primary/20 p-6 md:p-10 flex flex-col items-center text-center">
              <p className="text-sm font-bold uppercase tracking-[0.3em] mb-4 text-primary/60">Ticket de Rodízio</p>
              <h3 className="text-2xl md:text-3xl font-extrabold mb-2">Pizzas, Massas &amp; Mais</h3>
              <p className="text-sm text-primary/70 mb-8">+ Frango a Passarinho e Batata Frita</p>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-xl font-bold">R$</span>
                <span className="text-7xl font-black tracking-tighter">39</span>
                <span className="text-lg font-bold">,90</span>
              </div>
              <p className="text-xs font-medium text-primary/50 mb-6 italic">Valor por pessoa. Bebidas não inclusas.</p>
              <div className="w-full border-t border-primary/10 pt-6">
                <img alt="Rodizio de pizza" className="w-full h-32 object-cover rounded-lg" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDR4kYvNYcfIJ5J9qzT6akm_LQzrMtB_b9FIOB4OgtXNGUhl5m7ZPgpzZQnzPJa5ehE8ap0pgiDJeQQcDVKpGX1Sj9gmLFTSZYIpAe2GiZS_Wds2CnFmBpW24uMNoBadfXaltbWnaw7lHZY90oWRHKOsh6cLXSLgU-f2wJ962cj39Tia_JaEbfz74G0D_8MZGm81u0absMfw1X2QEAag3eZ5s6NL9MK6XwzP7ST4lZ70RWt9ihYdgo35lWip7Z3Uer_7zMcdM6m5pg" />
              </div>
            </div>
          </div>
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary text-cream rounded-full flex items-center justify-center text-center p-4 border-4 border-forest transform -rotate-12">
            <p className="text-xs font-black uppercase leading-tight">Melhor <br /> de <br /> Rondonópolis</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Menu() {
  return (
    <section className="py-24 px-6 lg:px-20 bg-background-light" id="menu">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-black text-primary mb-4">Destaques do Cardápio</h2>
            <p className="text-slate-600 max-w-md">Uma seleção artesanal de nossos sabores mais pedidos, preparados com ingredientes locais e frescos.</p>
          </div>
          <div className="flex gap-2">
            <button className="px-6 py-2 rounded-full bg-primary text-white font-bold text-sm">Salgadas</button>
            <button className="px-6 py-2 rounded-full bg-slate-200 text-slate-700 font-bold text-sm hover:bg-slate-300">Doces</button>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {highlights.map((item) => (
            <div key={item.id} className="group">
              <div className="aspect-square rounded-xl overflow-hidden mb-4 bg-slate-200">
                <img alt={item.imageAlt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={item.imageUrl} />
              </div>
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-xl font-bold text-primary italic font-serif">{item.name}</h4>
                <span className="text-primary font-bold">R$ {item.price}</span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <button className="inline-flex items-center gap-2 text-primary font-extrabold border-b-2 border-primary pb-1 hover:gap-4 transition-all">
            Ver Cardápio Completo
            <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>
      </div>
    </section>
  );
}

function Reservation() {
  return (
    <section className="py-24 px-6 lg:px-20 bg-cream" id="reserva">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-xl overflow-hidden grid lg:grid-cols-2">
        <div className="p-8 md:p-16 flex flex-col justify-center">
          <h2 className="text-4xl font-black text-primary mb-4">Reserve sua Mesa</h2>
          <p className="text-slate-600 mb-8">Garanta seu lugar no melhor rodízio de pizzas e massas. Receba a confirmação instantânea no seu e-mail.</p>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-xs font-bold uppercase text-primary/50 mb-1 ml-1">Nome Completo</label>
                <input className="w-full rounded-lg border-primary/10 bg-background-light p-3 focus:ring-primary focus:border-primary" placeholder="Seu nome" type="text" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-primary/50 mb-1 ml-1">Data</label>
                <input className="w-full rounded-lg border-primary/10 bg-background-light p-3 focus:ring-primary focus:border-primary" type="date" />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase text-primary/50 mb-1 ml-1">Horário</label>
                <select className="w-full rounded-lg border-primary/10 bg-background-light p-3 focus:ring-primary focus:border-primary">
                  <option>18:30</option>
                  <option>19:00</option>
                  <option>20:00</option>
                  <option>21:00</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-bold uppercase text-primary/50 mb-1 ml-1">Número de Pessoas</label>
                <input className="w-full rounded-lg border-primary/10 bg-background-light p-3 focus:ring-primary focus:border-primary" max="20" min="1" type="number" defaultValue="2" />
              </div>
            </div>
            <button className="w-full py-4 bg-primary text-white font-bold rounded-full mt-6 shadow-lg hover:shadow-primary/20 transition-all">
              Confirmar Reserva
            </button>
          </form>
        </div>
        <div className="hidden lg:block relative">
          <img alt="Restaurante Interior" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnSjbk_FLeZkjD0dlml918n7wlVjFgtEjmeM476fgP2TeBLLcZnDDF7wmNY4vEJ6VzY89PqzFmWbqWJ0NGe--PdCGwcFT9tCYtOCO3eHglSZSwpiNw_y4SpdRmprzN---Mr3lQ7say5nGbkmLibIHF6AX20_us-KRjdfsjYuWr_9wobJU3dCaYFiQCTgA01u17Tkb3YHtthRXmfpilAFnHKt4JjU7ECirShEVE3Zh6STOREcBsQnce0_Woxt5DzuZPuNXQvk16V3A" />
          <div className="absolute inset-0 bg-primary/20"></div>
        </div>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section className="py-24 px-6 lg:px-20 bg-background-light" id="local">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        <h2 className="text-3xl font-black text-primary mb-10">Onde Estamos</h2>
        <div className="w-full h-[400px] rounded-xl overflow-hidden shadow-md border-4 border-white">
          <img alt="Mapa Localização" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAy6GXDiDRMln1eHI4y6_kmDOyG5JfCWu6qtbvIEwH_GHFZasrxu9_mIHXh8CjGhXydugNXWWnSrFEsS5Zq_dB9J_NoIPsSw3PHWNJBBI42gtgJYbYkNvQOZVEU2MoVT4diAQ2s9O4QQLwvNrsVQ8g8j0EoMDoIxdZPt5nubKCMLp58KXksNW63Fg92Si2zFcgmdsAG48Xv8ikeOjqxcuhfSHGQUSbGfJ_RGbrv3WIAZHCqtZs3fy7uUXN5ioxdlGdUNOiGCueBnKI" />
        </div>
        <div className="mt-8 grid md:grid-cols-3 gap-8 w-full">
          <div className="flex items-center gap-4 bg-white p-6 rounded-xl border border-primary/5 shadow-sm">
            <span className="material-symbols-outlined text-primary text-3xl">location_on</span>
            <div>
              <h4 className="font-bold text-primary">Endereço</h4>
              <p className="text-sm text-slate-600">Al. Raimundo De Matos Filho, 253 - Rondonópolis/MT</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white p-6 rounded-xl border border-primary/5 shadow-sm">
            <span className="material-symbols-outlined text-primary text-3xl">schedule</span>
            <div>
              <h4 className="font-bold text-primary">Horário</h4>
              <p className="text-sm text-slate-600">Terça a Domingo, 19h às 22:30h</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white p-6 rounded-xl border border-primary/5 shadow-sm">
            <span className="material-symbols-outlined text-primary text-3xl">call</span>
            <div>
              <h4 className="font-bold text-primary">Telefone</h4>
              <p className="text-sm text-slate-600">(66) 99999-8888</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-primary text-cream py-16 px-6 lg:px-20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center md:items-start gap-12">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-6">
            <span className="material-symbols-outlined text-3xl">local_pizza</span>
            <h2 className="text-2xl font-black">Pizzaria Seu Lima</h2>
          </div>
          <p className="text-cream/60 max-w-xs mb-8">Tradição italiana e sabor brasileiro no coração de Rondonópolis desde 2010.</p>
          <div className="flex justify-center md:justify-start gap-4">
            <a className="w-10 h-10 rounded-full bg-forest flex items-center justify-center hover:bg-cream hover:text-primary transition-colors" href="#">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"></path></svg>
            </a>
            <a className="w-10 h-10 rounded-full bg-forest flex items-center justify-center hover:bg-cream hover:text-primary transition-colors" href="#">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path></svg>
            </a>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-12 text-sm">
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest">Navegação</h4>
            <ul className="space-y-4 text-cream/60">
              <li><a className="hover:text-cream transition-colors" href="#rodizio">Rodízio</a></li>
              <li><a className="hover:text-cream transition-colors" href="#menu">Cardápio</a></li>
              <li><a className="hover:text-cream transition-colors" href="#reserva">Reservas</a></li>
              <li><a className="hover:text-cream transition-colors" href="#contato">Trabalhe Conosco</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-6 uppercase tracking-widest">Atendimento</h4>
            <ul className="space-y-4 text-cream/60">
              <li>(66) 3421-0000</li>
              <li>suporte@seulima.com.br</li>
              <li>Rondonópolis - MT</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto border-t border-cream/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-cream/40 gap-4">
        <p>© 2024 Pizzaria Seu Lima. Todos os direitos reservados.</p>
        <div className="flex gap-8">
          <a className="hover:text-cream transition-colors" href="#">Termos de Uso</a>
          <a className="hover:text-cream transition-colors" href="#">Política de Privacidade</a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen">
      <Header />
      <main>
        <Hero />
        <Rodizio />
        <Menu />
        <Reservation />
        <Location />
      </main>
      <Footer />
    </div>
  )
}

export default App
