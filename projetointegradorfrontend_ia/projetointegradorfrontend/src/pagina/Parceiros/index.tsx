import { useEffect, useState } from 'react';
import '../../stylo_css/stylo.css';
import { api } from '../../services/api';

interface ParceiroItem {
    id: string | number;
    nome: string;
    esporte: string;
    cidade?: string | null;
    descricao?: string | null;
    imagem?: string | null;
}

const CATEGORIAS_PADRAO = [
    'Beach Tennis',
    'Corrida',
    'Futebol',
    'Futevôlei',
    'Natação',
    'Tênis',
    'Basquete',
    'Frescobol',
    'Treino funcional',
    'Ioga',
];

function Parceiros() {
    const [parceiros, setParceiros] = useState<ParceiroItem[]>([]);
    const [busca, setBusca] = useState('');
    const [categoriaSelecionada, setCategoriaSelecionada] = useState('');
    const [carregando, setCarregando] = useState(false);
    const [erro, setErro] = useState('');

    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [novoNome, setNovoNome] = useState('');
    const [novoEsporte, setNovoEsporte] = useState('');
    const [novaCidade, setNovaCidade] = useState('');
    const [novaImagem, setNovaImagem] = useState('');
    const [salvando, setSalvando] = useState(false);

    const carregarDados = async () => {
        setErro('');
        setCarregando(true);
        try {
            const dados = await api.CarregarParceiros();
            setParceiros(Array.isArray(dados) ? dados : []);
        } catch (err) {
            setErro(err instanceof Error ? err.message : 'Erro ao carregar parceiros do banco de dados.');
        } finally {
            setCarregando(false);
        }
    };

    useEffect(() => {
        carregarDados();
    }, []);

    const handleCadastrarParceiro = async (e: React.FormEvent) => {
        e.preventDefault();
        setErro('');

        if (!novoNome.trim() || !novoEsporte.trim()) {
            setErro('Informe o nome e o esporte do parceiro.');
            return;
        }

        setSalvando(true);
        try {
            const criado = await api.CadastrarParceiro({
                nome: novoNome.trim(),
                esporte: novoEsporte.trim(),
                cidade: novaCidade.trim() || undefined,
                imagem: novaImagem.trim() || undefined,
            });
            setParceiros((prev) => [criado, ...prev]);
            setNovoNome('');
            setNovoEsporte('');
            setNovaCidade('');
            setNovaImagem('');
            setMostrarFormulario(false);
        } catch (err) {
            setErro(err instanceof Error ? err.message : 'Erro ao cadastrar parceiro.');
        } finally {
            setSalvando(false);
        }
    };

    const categoriasDisponiveis = Array.from(
        new Set([
            ...CATEGORIAS_PADRAO,
            ...parceiros.map((p) => p.esporte).filter(Boolean),
        ])
    ).sort((a, b) => a.localeCompare(b, 'pt-BR'));

    const parceirosFiltrados = parceiros.filter((parceiro) => {
        const matchCategoria =
            !categoriaSelecionada ||
            parceiro.esporte.toLowerCase() === categoriaSelecionada.toLowerCase();
        const termo = busca.trim().toLowerCase();
        const matchBusca =
            !termo ||
            parceiro.nome.toLowerCase().includes(termo) ||
            parceiro.esporte.toLowerCase().includes(termo) ||
            (parceiro.cidade || '').toLowerCase().includes(termo);
        return matchCategoria && matchBusca;
    });

    return (
        <div className="parceiros-master">
            {/* Barra de Pesquisa e Ação */}
            <div className="pesquisa-container" style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <input
                    type="text"
                    className="input-pesquisa"
                    placeholder="Buscar Fit Friend"
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                />
                <button
                    type="button"
                    className="btn-filtro"
                    onClick={() => setMostrarFormulario((prev) => !prev)}
                >
                    {mostrarFormulario ? 'Cancelar' : '+ Novo Parceiro'}
                </button>
            </div>

            {erro && (
                <p style={{ color: '#ff6b6b', marginBottom: '12px', fontWeight: 600 }} role="alert">
                    {erro}
                </p>
            )}

            {mostrarFormulario && (
                <form
                    onSubmit={handleCadastrarParceiro}
                    style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '10px',
                        marginBottom: '20px',
                        padding: '16px',
                        borderRadius: '12px',
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    }}
                >
                    <input
                        type="text"
                        className="comentario-input"
                        placeholder="Nome do parceiro"
                        value={novoNome}
                        onChange={(e) => setNovoNome(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        className="comentario-input"
                        placeholder="Modalidade / Esporte"
                        value={novoEsporte}
                        onChange={(e) => setNovoEsporte(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        className="comentario-input"
                        placeholder="Cidade (opcional)"
                        value={novaCidade}
                        onChange={(e) => setNovaCidade(e.target.value)}
                    />
                    <input
                        type="url"
                        className="comentario-input"
                        placeholder="URL da imagem (opcional)"
                        value={novaImagem}
                        onChange={(e) => setNovaImagem(e.target.value)}
                    />
                    <button type="submit" className="btn-comentar-enviar" disabled={salvando}>
                        {salvando ? 'Salvando...' : 'Salvar Parceiro'}
                    </button>
                </form>
            )}

            {/* Filtros de modalidades */}
            <div className="filtros-scroll">
                <button
                    type="button"
                    className={`btn-filtro ${categoriaSelecionada === '' ? 'ativo' : ''}`}
                    onClick={() => setCategoriaSelecionada('')}
                >
                    Todos
                </button>
                {categoriasDisponiveis.map((categoria) => (
                    <button
                        type="button"
                        key={categoria}
                        className={`btn-filtro ${
                            categoriaSelecionada.toLowerCase() === categoria.toLowerCase()
                                ? 'ativo'
                                : ''
                        }`}
                        onClick={() =>
                            setCategoriaSelecionada((prev) =>
                                prev.toLowerCase() === categoria.toLowerCase() ? '' : categoria
                            )
                        }
                    >
                        {categoria}
                    </button>
                ))}
            </div>

            {/* Grelha de Cartões vindos do MySQL */}
            <div className="grid-parceiros">
                {carregando ? (
                    <p>Carregando parceiros...</p>
                ) : parceirosFiltrados.length === 0 ? (
                    <p>Nenhum parceiro encontrado com os filtros atuais.</p>
                ) : (
                    parceirosFiltrados.map((parceiro) => (
                        <div className="cartao-parceiro" key={parceiro.id}>
                            <div className="parceiro-info">
                                <h3>{parceiro.nome}</h3>
                                <p>
                                    Parceiro • {parceiro.esporte}
                                    {parceiro.cidade ? ` • ${parceiro.cidade}` : ''}
                                </p>
                            </div>
                            <div className="parceiro-avatar">
                                {parceiro.imagem && (
                                    <img
                                        src={parceiro.imagem}
                                        alt={parceiro.nome}
                                        className="parceiro-avatar-img"
                                        onError={(e) => {
                                            e.currentTarget.style.display = 'none';
                                        }}
                                    />
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default Parceiros;
