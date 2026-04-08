"use client"

import { useEffect, useState } from "react"
import { Typography } from "@/components/typography"
import { SiteMenu } from "./site-menu"
import Link from "next/link"

const SESSION_KEY = "galaxy_session"

export function SiteHeader() {
  const [session, setSession] = useState<string | null>(null)

  useEffect(() => {
    setSession(localStorage.getItem(SESSION_KEY))
  }, [])

  return (
    <header className="site-glow mb-4 rounded-xl border bg-gradient-to-r from-secondary via-slate-700 to-slate-600 px-4 py-4 text-white md:px-6">
      <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <Typography variant="h1" className="text-2xl font-bold text-white md:text-3xl">
            Галактика
          </Typography>
          <Typography className="text-sm text-white/90 md:text-base">
            Разработка программного обеспечения
          </Typography>
        </div>
        {session ? (
          <div className="rounded-lg bg-white/10 px-4 py-3 text-right md:w-64">
            <Typography className="text-sm text-white/80">Имя</Typography>
            <Typography className="text-lg font-semibold">{session}</Typography>
            <Link href="/account" className="mt-2 inline-block rounded border border-white/50 px-3 py-1 text-sm">
              аккаунт
            </Link>
          </div>
        ) : (
          <form className="grid gap-2 rounded-lg bg-white/10 p-3 md:w-64" action="#">
            <input className="rounded border border-white/30 bg-white/90 px-3 py-1.5 text-sm text-black" placeholder="имя" />
            <input type="password" className="rounded border border-white/30 bg-white/90 px-3 py-1.5 text-sm text-black" placeholder="почта" />
            <div className="flex justify-end gap-2 text-sm">
              <button type="button" className="rounded bg-primary px-3 py-1 text-primary-foreground">войти</button>
              <Link href="/account" className="rounded border border-white/50 px-3 py-1">регистрация</Link>
            </div>
          </form>
        )}
      </div>
      <hr className="my-4 border-white/30" />
      <SiteMenu />
    </header>
  )
}
