const responses = {
  200: 'Success. Verify the returned content and application rendering.',
  401: 'Authentication failed. Check the server-side credential, expiry and revocation. Never expose tokens.',
  403: 'Access refused. Check resource permissions and credential scope.',
  404: 'Resource not found. Verify endpoint, project, dataset and resource identifiers.',
  429: 'Rate limited. Check Retry-After and use bounded backoff.',
  500: 'Server error. Capture sanitized response and request ID; check service status and escalate if persistent.'
};
function diagnose(status) { return responses[status] || 'Unknown response. Inspect the documented status and sanitized response.'; }
if (typeof module !== 'undefined') module.exports = { diagnose };
if (typeof document !== 'undefined') document.getElementById('run').addEventListener('click', () => { document.getElementById('result').textContent = diagnose(document.getElementById('status').value); });
