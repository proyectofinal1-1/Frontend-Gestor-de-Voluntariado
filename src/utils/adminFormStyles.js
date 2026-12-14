// ==========================================
// ESTILOS REUTILIZABLES DEL PANEL DE ADMINISTRACIÓN
// ==========================================

export const estiloInput = `
  w-full min-w-0 box-border
  px-3.5 py-3
  border border-solid border-[#DEDEDE]
  rounded-lg bg-white
  font-poppins text-[13px]! text-negro
  focus:border-corporativo
  focus:outline-none!
  focus:ring-1
  focus:ring-corporativo
`;

export const estiloLabel = `
  block mb-1.5
  text-[13px] font-medium text-negro
`;

export const estiloBotonPrincipal = `
  inline-flex items-center justify-center gap-2
  px-5 py-3
  border-0 rounded-lg
  bg-corporativo text-negro
  font-poppins text-[13px]! font-semibold
  cursor-pointer
  hover:bg-coral
  transition-colors duration-200
  disabled:opacity-50 disabled:cursor-not-allowed
`;

export const estiloBotonCancelar = `
  inline-flex items-center justify-center
  px-5 py-3
  border-0 rounded-lg
  bg-[#F0F0F0] text-negro
  font-poppins text-[13px]! font-medium
  cursor-pointer
  hover:bg-[#E5E5E5]
`;

export const estiloAccion = `
  inline-flex items-center justify-center
  w-[34px] h-[34px] shrink-0
  border border-solid border-transparent
  rounded-[7px] cursor-pointer
  transition-colors duration-200
  hover:border-current
`;

export const estiloPanel = `
  bg-white min-w-0
  border border-solid border-borde
  rounded-xl p-6
  max-[600px]:p-4
`;

export const estiloSelect = `
  box-border min-w-0
  px-3 py-2.5
  border border-solid border-[#DEDEDE]
  rounded-lg bg-white
  font-poppins text-[12px]!
  text-negro cursor-pointer
  focus:border-corporativo
  focus:outline-none!
  focus:ring-1 focus:ring-corporativo
`;

export const estiloDialog = `
  fixed inset-0 m-auto!
  w-[calc(100%-32px)]
  max-h-[90dvh]
  p-0! border-0!
  rounded-2xl
  bg-white text-negro
  overflow-y-auto
  shadow-[0_20px_60px_rgba(0,0,0,0.2)]
  backdrop:bg-black/55
`;

// ==========================================
// ESTILOS DE ESTADOS Y MODALES DE SOLICITUDES
// ==========================================

export const estiloEstado = `
  inline-block rounded-full px-3 py-[5px]
  text-[11px] font-medium whitespace-nowrap
`;

export const estiloAccionSolicitud = `
  flex items-center justify-center
  w-[34px] h-[34px] shrink-0
  border border-solid border-transparent
  rounded-[7px] cursor-pointer
  transition-colors duration-200
  hover:border-current
  disabled:opacity-50 disabled:cursor-not-allowed
`;

export const estiloOverlay = `
  fixed inset-0 z-[100]
  flex items-center justify-center
  p-5 bg-negro/60
`;

export const estiloModal = `
  relative w-full max-h-[90dvh]
  overflow-y-auto p-7
  bg-white rounded-[14px]
  shadow-[0_15px_50px_rgba(0,0,0,0.2)]
  max-[700px]:p-[22px]
`;

export const estiloBotonModal = `
  flex items-center justify-center gap-2
  px-5 py-[11px]
  border-0 rounded-lg
  font-poppins text-[13px] font-medium
  cursor-pointer transition-all
  hover:brightness-[0.92]
  disabled:opacity-50 disabled:cursor-not-allowed
  max-[700px]:flex-1
  max-[700px]:p-2.5
`;

export const estiloAceptar = "bg-[#15803D] text-white";
export const estiloDenegar = "bg-[#B91C1C] text-white";
export const estiloCancelar = "bg-[#F0F0F0] text-negro";