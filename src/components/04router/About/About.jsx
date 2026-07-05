import React from 'react'

export default function About() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16">
      <div className="rounded-3xl bg-white p-8 shadow-lg ring-1 ring-gray-200">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-700">About</p>
        <h1 className="mt-4 text-4xl font-bold text-gray-900">This page is now rendering.</h1>
        <p className="mt-4 text-lg leading-8 text-gray-600">
          The app was failing to compile because the About route was imported as a default export,
          but the file was empty. This component restores that route and gives the router a real
          page to render.
        </p>
      </div>
    </section>
  )
}
