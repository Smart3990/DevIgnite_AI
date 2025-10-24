import { Sandpack } from '@codesandbox/sandpack-react'

export default function PreviewPane({ code }) {
  return (
    <div className="h-full">
      <Sandpack
        theme="dark"
        template="react"
        files={{
          '/App.js': code,
        }}
        options={{
          showNavigator: false,
          showTabs: false,
          showLineNumbers: true,
          editorHeight: '100%',
          autorun: true,
        }}
      />
    </div>
  )
}
