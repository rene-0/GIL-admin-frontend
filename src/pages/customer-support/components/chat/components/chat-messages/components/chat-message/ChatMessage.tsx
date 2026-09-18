import Markdown from 'react-markdown'
import { Message } from '../../../../../../../../models/types/Message'
import { AudioMessage } from './AudioMessage'

type ChatMessageProps = {
  content: string
  type: Message['type']
  mediaId: Message['mediaId']
  transcription: Message['transcription']
}

export function ChatMessage({ content, type, mediaId, transcription }: ChatMessageProps) {
  if (type === 'audio') {
    return <AudioMessage mediaId={mediaId} transcription={transcription} />
  }

  return <Markdown>{content}</Markdown>
}
