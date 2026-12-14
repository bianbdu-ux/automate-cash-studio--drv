import React from 'react';

interface FirestoreErrorBoundaryState {
  hasError: boolean;
  errorMessage: string | null;
}

export class FirestoreErrorBoundary extends React.Component<
  { children: React.ReactNode },
  FirestoreErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: null };
  }

  static getDerivedStateFromError(error: Error): FirestoreErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Erro inesperado na comunicação com o banco de dados.',
    };
  }

  render() {
    if (this.state.hasError) {
      let friendlyDetail = this.state.errorMessage || '';
      try {
        const parsed = JSON.parse(friendlyDetail);
        if (parsed && parsed.error) {
          friendlyDetail = `${parsed.operationType?.toUpperCase() || 'DB'} em ${parsed.path || 'coleção'}: ${parsed.error}`;
        }
      } catch {
        // Mensagem em texto simples
      }

      return (
        <div className="min-h-screen bg-[#0B0F17] text-slate-100 flex items-center justify-center p-6">
          <div className="max-w-lg w-full bg-[#121824] border border-slate-800 rounded-xl p-6 space-y-4">
            <p className="text-xs font-mono text-rose-400">Alerta de Persistência Firestore</p>
            <h2 className="text-lg font-semibold text-slate-50">
              Não foi possível concluir a operação no banco de dados
            </h2>
            <p className="text-xs font-mono text-slate-300 bg-[#0B0F17] p-3.5 rounded-lg break-words">
              {friendlyDetail}
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, errorMessage: null })}
              className="px-4 py-2 text-xs font-medium text-white bg-rose-600 hover:bg-rose-500 rounded-lg transition-colors cursor-pointer"
            >
              Tentar Novamente
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
