import { Loader2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { AxiosHttpClient } from '../../../../../../../../helpers/axios-http-client'
import { Message } from '../../../../../../../../models/types/Message'

interface AudioMessageProps {
  mediaId: Message['mediaId']
  transcription: Message['transcription']
}

export function AudioMessage({ mediaId, transcription }: AudioMessageProps) {
  const [audioUrl, setAudioUrl] = useState<string | null>(null)

  useEffect(() => {
    let objectUrl: string | null = null

    async function loadAudio() {
      const response = await AxiosHttpClient.request<Blob>({
        method: 'GET',
        url: '/media/' + mediaId,
        responseType: 'blob',
      })

      objectUrl = URL.createObjectURL(response)
      setAudioUrl(objectUrl)
    }

    loadAudio()

    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl)
      }
    }
  }, [mediaId])

  if (!audioUrl) {
    return (
      <div className="flex flex-col items-center gap-2">
        <Loader2 className="animate-spin" />
        <span>Carregando áudio...</span>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <audio controls src={audioUrl} />
      <span className="text-xs text-zinc-400 max-w-75">{transcription}</span>
    </div>
  )
}
