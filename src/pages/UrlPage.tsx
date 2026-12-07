import ScanForm from '../components/ScanForm'
import { analyzeUrl, URL_SAMPLES } from '../lib/detect'

export default function UrlPage() {
  return <ScanForm type="url" icon="🔗" title="URL Scam Detection" sub="Checks the link’s structure. The URL is never opened or contacted." placeholder="Paste a suspicious website URL here..." samples={URL_SAMPLES} run={analyzeUrl}
    note="Pattern checks only, not a reputation lookup. HTTPS isn’t proof of safety; HTTP or a short link alone isn’t proof of fraud." />
}
