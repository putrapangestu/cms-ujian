import { createFileRoute, Outlet, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/_auth')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div id="main-wrapper" className="auth-customizer-none">
      <div 
        className="position-relative overflow-hidden min-vh-100 w-100"
        style={{
          background: '#1A4043',
        }}
      >
        <div className="position-relative z-index-5">
          <div className="row g-0">
            {/* Left Section */}
            <div 
              className="col-xl-7 col-xxl-8 d-flex flex-column justify-content-between p-4 p-md-5 position-relative auth-left-panel"
              style={{
                backgroundColor: '#1A4043',
                backgroundImage: 'radial-gradient(circle at 80% 20%, rgba(43, 85, 81, 0.6) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(200, 170, 116, 0.08) 0%, transparent 50%), linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px)',
                backgroundSize: '100% 100%, 100% 100%, 32px 32px, 32px 32px',
                backgroundPosition: 'center',
              }}
            >
              <Link
                to="/"
                className="text-nowrap logo-img d-block w-100"
                style={{ textDecoration: 'none' }}
              >
                <div className="d-flex align-items-center gap-3">
                  <img
                    src="/logo-anlearning.jpeg"
                    alt="AN Learning Logo"
                    style={{
                      height: '52px',
                      width: '52px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                      border: '2px solid #DEC282',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                    }}
                  />
                  <div className="d-flex flex-column">
                    <span className="fs-5 fw-bolder text-white leading-tight">
                      AN Learning
                    </span>
                    <span
                      className="text-uppercase tracking-wider font-semibold"
                      style={{
                        fontSize: '9px',
                        color: '#DEC282',
                        letterSpacing: '2px',
                      }}
                    >
                      Bimbingan Belajar
                    </span>
                  </div>
                </div>
              </Link>
              
              {/* Glassmorphic Central Card - visible only on large screens */}
              <div className="d-none d-xl-flex align-items-center justify-content-center flex-grow-1">
                <div 
                  className="text-center p-5 rounded-4 border border-white/10"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    backdropFilter: 'blur(16px)',
                    maxWidth: '560px',
                    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.2)',
                  }}
                >
                  <span className="badge bg-secondary text-primary fw-bold mb-3 px-3 py-2 text-uppercase tracking-wider" style={{ fontSize: '10px', borderRadius: '50px' }}>
                    Portal Ujian Mandiri
                  </span>
                  <h3 className="text-white mb-3 fw-bold fs-6">Sistem CAT Terintegrasi</h3>
                  <p className="opacity-90 max-w-sm mx-auto mb-5 text-light-white" style={{ fontSize: '13px', lineHeight: '1.6', color: '#e2f0f0' }}>
                    Persiapan cerdas dan terarah menuju kelulusan seleksi abdi negara impian Anda bersama bimbingan belajar kedinasan terbaik.
                  </p>
                  
                  {/* Stats Cards - 3 Columns */}
                  <div className="row g-3 justify-content-center">
                    <div className="col-4">
                      <div className="px-2 py-3 rounded-3 bg-white/5 border border-white/5 h-100 d-flex flex-column justify-content-center">
                        <span className="d-block text-secondary fw-bold fs-5 mb-1" style={{ color: '#DEC282' }}>95%</span>
                        <span className="text-white opacity-70 d-block" style={{ fontSize: '9px', lineHeight: '1.2' }}>Kelulusan Alumni</span>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="px-2 py-3 rounded-3 bg-white/5 border border-white/5 h-100 d-flex flex-column justify-content-center">
                        <span className="d-block text-secondary fw-bold fs-5 mb-1" style={{ color: '#DEC282' }}>1000+</span>
                        <span className="text-white opacity-70 d-block" style={{ fontSize: '9px', lineHeight: '1.2' }}>Simulasi CAT</span>
                      </div>
                    </div>
                    <div className="col-4">
                      <div className="px-2 py-3 rounded-3 bg-white/5 border border-white/5 h-100 d-flex flex-column justify-content-center">
                        <span className="d-block text-secondary fw-bold fs-5 mb-1" style={{ color: '#DEC282' }}>500+</span>
                        <span className="text-white opacity-70 d-block" style={{ fontSize: '9px', lineHeight: '1.2' }}>Soal Per Paket</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer info in left panel - visible on large screens */}
              <div className="d-none d-xl-block">
                <p className="text-white opacity-50 mb-0" style={{ fontSize: '12px' }}>
                  &copy; 2026 AN Learning. All rights reserved.
                </p>
              </div>
            </div>

            {/* Right Section */}
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  )
}