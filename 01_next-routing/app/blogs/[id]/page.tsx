
import React from 'react'

export default async function page({params}:Promise<{id:string}>) {
    const resolveId = await params;
    const id = await resolveId.id;
  return (
    <div>page : {id}</div>
  )
}
