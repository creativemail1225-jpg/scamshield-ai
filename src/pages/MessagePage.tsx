import ScanForm from '../components/ScanForm'
import { analyzeMessage, MESSAGE_SAMPLES } from '../lib/detect'

export default function MessagePage() {
  return <ScanForm type="message" icon="💬" title="Message Scam Detection" sub="Analyze suspicious SMS or WhatsApp messages for known scam patterns." placeholder="Paste your suspicious SMS or WhatsApp message here..." multiline samples={MESSAGE_SAMPLES} run={analyzeMessage} />
}
