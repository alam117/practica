import React from "react";

export default function Modal({ abierto, onClose, titulo, children, resultado, movimientos, tipo, species, imagen }) {
  if (!abierto) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.55)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: "16px",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        style={{
          backgroundColor: "#fff",
          color: "#111",
          borderRadius: "10px",
          padding: "20px",
          width: "100%",
          maxWidth: "480px",
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.25)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "12px",
          }}
        >
          
          <div className="row">
            <div className="sm:col-6 mb-3 sm:mb-0">
                <div className="card">
                    <div className="card-body">
                        <h3>{resultado ? `Resultado: ${resultado.name}` : 'Ingrese un nombre de Pokémon'}</h3>

                        <div style={{ marginBottom: "12px" }}>
                            <img
                                src={imagen}
                                alt={
                                resultado?.name ? `Sprite de ${resultado.name}` : "Sprite de Pokémon"
                                }
                                style={{
                                width: "96px",
                                height: "96px",
                                imageRendering: "pixelated",
                                }}
                            />
                        </div>
                        
                            <h4>{tipo.length > 0 ? `Tipos: ${tipo.join(', ')}` : ''}</h4>
                            <h4>especies: {species}</h4>
                            {abierto && (
                                <div style={{ minHeight: "140px" }} id="collapseWidthExample">
                                {movimientos.length > 0 ? `Movimientos: ${movimientos.join(', ')}` : ''}
                                </div>
                            )}
                            
                    </div>
                </div>
            </div>
        </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar modal"
            style={{
              border: "none",
              background: "transparent",
              fontSize: "1.2rem",
              cursor: "pointer",
            }}
          >
            ✕
          </button>
        </div>

        <div>{children}</div>
      </div>
    </div>
  );
}