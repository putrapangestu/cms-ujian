import { createFileRoute, Link } from '@tanstack/react-router'
import { IconEye, IconEyeClosed, IconUser, IconLock } from '@tabler/icons-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { z } from 'zod'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/Form'
import { useLogin } from '@/data/hooks/api/useAuth'

export const Route = createFileRoute('/_auth/login')({
  component: RouteComponent,
})

const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})
type LoginFormData = z.infer<typeof loginSchema>

function RouteComponent() {
  const { trigger, isMutating } = useLogin()

  const [showPassword, setShowPassword] = useState(false)

  const form = useForm<LoginFormData>({
    mode: 'onChange',
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  })

  return (
    <div className="col-xl-5 col-xxl-4 bg-white border-start border-light shadow-lg min-vh-100 d-flex flex-column justify-content-center position-relative">
      {/* Decorative Dot Pattern in Top-Right Corner */}
      <div 
        className="position-absolute top-0 end-0 pointer-events-none d-none d-sm-block"
        style={{
          width: '120px',
          height: '120px',
          backgroundImage: 'radial-gradient(#C8AA74 1.5px, transparent 1.5px)',
          backgroundSize: '12px 12px',
          opacity: '0.12',
          margin: '20px',
        }}
      />

      <div className="authentication-login row justify-content-center align-items-center p-4 p-md-5">
        <div className="auth-max-width col-sm-10 col-md-8 px-2 px-md-4 position-relative z-index-2">
          {/* Badge "Portal Ujian" */}
          <div className="mb-3 text-center text-xl-start">
            <span 
              className="badge text-uppercase tracking-wider px-3 py-2"
              style={{ 
                backgroundColor: '#F0F5F5', 
                color: '#1A4043', 
                fontSize: '10px', 
                fontWeight: '700', 
                borderRadius: '50px',
                border: '1px solid rgba(26, 64, 67, 0.1)',
                display: 'inline-block'
              }}
            >
              Portal Ujian
            </span>
          </div>

          <div className="mb-5 text-center text-xl-start">
            <h2 className="mb-2 fs-7 fw-bolder" style={{ color: '#1A4043', letterSpacing: '-0.5px' }}>
              Selamat Datang
            </h2>
            <p className="text-muted" style={{ fontSize: '14px' }}>
              Silakan masuk ke akun Portal Ujian AN Learning Anda.
            </p>
          </div>

          {/* Form */}
          <Form {...form}>
            <form onSubmit={form.handleSubmit((data) => trigger(data))}>
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem className="mb-4">
                    <FormLabel className="fw-semibold text-dark" style={{ fontSize: '13px' }}>
                      Username
                    </FormLabel>
                    <FormControl>
                      <div className="position-relative">
                        <span className="position-absolute top-50 translate-middle-y start-0 ps-3 text-muted" style={{ pointerEvents: 'none' }}>
                          <IconUser width={18} height={18} />
                        </span>
                        <input
                          className="form-control py-2.5"
                          placeholder="Masukkan username Anda"
                          type="text"
                          style={{
                            paddingLeft: '42px',
                            borderRadius: '10px',
                            fontSize: '14px',
                            border: '1px solid #d1d5db',
                            boxShadow: 'none',
                          }}
                          {...field}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem className="mb-4">
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <FormLabel className="fw-semibold text-dark mb-0" style={{ fontSize: '13px' }}>
                        Password
                      </FormLabel>
                      <a 
                        href="#" 
                        className="text-decoration-none fw-semibold" 
                        style={{ color: '#C8AA74', fontSize: '12px' }}
                      >
                        Lupa password?
                      </a>
                    </div>
                    <FormControl>
                      <div className="position-relative">
                        <span className="position-absolute top-50 translate-middle-y start-0 ps-3 text-muted" style={{ pointerEvents: 'none' }}>
                          <IconLock width={18} height={18} />
                        </span>
                        <input
                          type={showPassword ? 'text' : 'password'}
                          className="form-control py-2.5"
                          placeholder="Masukkan password Anda"
                          style={{
                            paddingLeft: '42px',
                            paddingRight: '46px',
                            borderRadius: '10px',
                            fontSize: '14px',
                            border: '1px solid #d1d5db',
                            boxShadow: 'none',
                          }}
                          {...field}
                        />
                        <button
                          type="button"
                          className="btn border-0 position-absolute end-0 top-50 translate-middle-y pe-3 text-muted"
                          onClick={() => setShowPassword(!showPassword)}
                          style={{
                            background: 'transparent',
                            boxShadow: 'none',
                          }}
                        >
                          {!showPassword ? (
                            <IconEye width={18} />
                          ) : (
                            <IconEyeClosed width={18} />
                          )}
                        </button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Submit */}
              <button
                type="submit"
                className="btn btn-primary w-100 py-2.5 rounded-3 mt-4 fw-bold shadow-sm"
                disabled={form.formState.isSubmitting || isMutating}
                style={{
                  fontSize: '14px',
                  borderRadius: '10px',
                  letterSpacing: '0.5px',
                  backgroundColor: '#1A4043',
                  borderColor: '#1A4043',
                  transition: 'all 0.2s ease',
                }}
              >
                {form.formState.isSubmitting || isMutating ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Menghubungkan...
                  </>
                ) : (
                  'Masuk Aplikasi'
                )}
              </button>
            </form>
          </Form>

          {/* Divider */}
          <div className="d-flex align-items-center my-4">
            <hr className="flex-grow-1 text-muted opacity-25 my-0" />
            <span className="px-3 text-muted" style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px' }}>atau</span>
            <hr className="flex-grow-1 text-muted opacity-25 my-0" />
          </div>

          {/* Contact Admin */}
          <div className="text-center mb-4">
            <span className="text-muted" style={{ fontSize: '13px' }}>Butuh bantuan akses? </span>
            <a 
              href="https://wa.me/628123456789" 
              className="text-decoration-none fw-bold" 
              style={{ color: '#1A4043', fontSize: '13px' }}
              target="_blank"
              rel="noopener noreferrer"
            >
              Hubungi Admin
            </a>
          </div>

          {/* Back Link */}
          <div className="text-center">
            <Link
              to="/"
              className="text-decoration-none fw-semibold"
              style={{ color: '#C8AA74', fontSize: '13px' }}
            >
              &larr; Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
