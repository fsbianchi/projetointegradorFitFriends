import { useState } from 'react';
import '../../stylo_css/stylo.css';

function Parceiros() {
    const [busca, setBusca] = useState('');

    const parceiros = [
        {
            id: 1,
            nome: "Arena Bauru",
            esporte: "Futevôlei",
            imagem: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=300&q=80"
        },
        {
            id: 2,
            nome: "Espaço Fit Life",
            esporte: "Treino funcional",
            imagem: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=300&q=80"
        },
        {
            id: 3,
            nome: "Clube da Corrida Bauru",
            esporte: "Corrida",
            imagem: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=300&q=80"
        },
        {
            id: 4,
            nome: "Beach Tennis Center",
            esporte: "Beach Tennis",
            imagem: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=300&q=80"
        },
        {
            id: 5,
            nome: "Academia Flex Power",
            esporte: "Ioga",
            imagem: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=300&q=80"
        },
        {
            id: 6,
            nome: "Quadra Urbana Basquete",
            esporte: "Basquete",
            imagem: "https://images.unsplash.com/photo-1519861531473-9200262188bf?auto=format&fit=crop&w=300&q=80"
        }
    ];

    const parceirosFiltrados = parceiros.filter((parceiro) =>
        parceiro.nome.toLowerCase().includes(busca.trim().toLowerCase())
    );

    return (
        <div className="parceiros-master">
            <div className="pesquisa-container">
                <input
                    type="text"
                    className="input-pesquisa"
                    placeholder="Buscar Fit Friend"
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                />
            </div>

            <div className="filtros-scroll">
                <button className="btn-filtro">Beach Tennis</button>
                <button className="btn-filtro">Corrida</button>
                <button className="btn-filtro">Futebol</button>
                <button className="btn-filtro">Futevôlei</button>
                <button className="btn-filtro">Natação</button>
                <button className="btn-filtro">Tênis</button>
                <button className="btn-filtro">Basquete</button>
                <button className="btn-filtro">Frescobol</button>
                <button className="btn-filtro">Treino funcional</button>
                <button className="btn-filtro">Ioga</button>
            </div>

            <div className="grid-parceiros">
                {parceirosFiltrados.map((parceiro) => (
                    <div className="cartao-parceiro" key={parceiro.id}>
                        <div className="parceiro-info">
                            <h3>{parceiro.nome}</h3>
                            <p>Parceiro • {parceiro.esporte}</p>
                        </div>
                        <div className="parceiro-avatar">
                            <img
                                src={parceiro.imagem}
                                alt={parceiro.nome}
                                className="parceiro-avatar-img"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Parceiros;
