import { useState, useEffect } from 'react'
import { Device } from '@capacitor/device'
import { Network } from '@capacitor/network'
import { App as CapacitorApp } from '@capacitor/app'
import { Share } from '@capacitor/share'
import './App.css'

function App() {
  // State for device information
  const [deviceInfo, setDeviceInfo] = useState({
    model: 'Loading...',
    platform: 'Loading...',
    osVersion: 'Loading...',
    manufacturer: 'Loading...'
  })

  // State for app information
  const [appInfo, setAppInfo] = useState({
    name: 'Loading...',
    version: 'Loading...',
    build: 'Loading...'
  })

  // State for network status
  const [networkStatus, setNetworkStatus] = useState({
    connected: false,
    connectionType: '⏳ Loading...'
  })

  // Session ID
  const [sessionId, setSessionId] = useState('')

  // Generate random session ID
  const generateSessionId = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    let result = ''
    for (let i = 0; i < 12; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return result
  }

  // Load device information
  const loadDeviceInfo = async () => {
    try {
      const info = await Device.getInfo()
      console.log('Device info received:', info) // Debug log
      setDeviceInfo({
        model: info.model || 'Not Available',
        platform: info.platform || 'Web',
        osVersion: info.osVersion || 'Not Available',
        manufacturer: info.manufacturer || 'Not Available'
      })
    } catch (error) {
      console.error('Error loading device info:', error)
      // Set fallback values when API fails
      setDeviceInfo({
        model: 'Not Available',
        platform: 'Web',
        osVersion: 'Not Available',
        manufacturer: 'Not Available'
      })
    }
  }

  // Load app information
  const loadAppInfo = async () => {
    try {
      const info = await CapacitorApp.getInfo()
      console.log('App info received:', info) // Debug log
      setAppInfo({
        name: info.name || 'Device Dashboard',
        version: info.version || '1.0.0',
        build: info.build || '1'
      })
    } catch (error) {
      console.error('Error loading app info:', error)
      // Set fallback values when API fails
      setAppInfo({
        name: 'Device Dashboard',
        version: '1.0.0',
        build: '1'
      })
    }
  }

  // Load network status
  const loadNetworkStatus = async () => {
    try {
      const status = await Network.getStatus()
      console.log('Network status received:', status) // Debug log
      const connectionType = getConnectionTypeDisplay(status.connectionType, status.connected)
      setNetworkStatus({
        connected: status.connected,
        connectionType: connectionType
      })
    } catch (error) {
      console.error('Error loading network status:', error)
      // Set fallback values when API fails
      const isOnline = navigator.onLine || false
      setNetworkStatus({
        connected: isOnline,
        connectionType: getConnectionTypeDisplay(null, isOnline)
      })
    }
  }

  // Helper function to format connection type display
  const getConnectionTypeDisplay = (type, connected) => {
    // Check if we're running in a web browser
    const isWeb = window.location.protocol.startsWith('http')
    
    if (!connected) {
      return '❌ Offline'
    }
    
    if (!type || type === 'unknown') {
      if (isWeb) {
        // On web, try to detect connection type using other methods
        const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection
        if (connection) {
          const effectiveType = connection.effectiveType
          if (effectiveType === '4g' || effectiveType === '3g' || effectiveType === '2g') {
            return '📱 Mobile Data'
          }
          if (connection.type === 'wifi') {
            return '📶 WiFi'
          }
          if (connection.type === 'ethernet') {
            return '🔌 Ethernet'
          }
        }
        // Fallback for web browsers - assume WiFi/Ethernet for desktop
        return '🌐 Online (Web)'
      }
      return '📡 Connected'
    }
    
    const typeMap = {
      'wifi': '📶 WiFi',
      'cellular': '📱 Cellular',
      'ethernet': '🔌 Ethernet',
      'bluetooth': '📡 Bluetooth',
      'wimax': '📶 WiMAX',
      'none': '❌ Offline'
    }
    
    return typeMap[type.toLowerCase()] || `📡 ${type.charAt(0).toUpperCase() + type.slice(1)}`
  }

  // Share device information
  const shareDeviceInfo = async () => {
    const info = `Device Dashboard - Session ${sessionId}

Device Information:
• Model: ${deviceInfo.model}
• Platform: ${deviceInfo.platform}
• OS Version: ${deviceInfo.osVersion}
• Manufacturer: ${deviceInfo.manufacturer}

App Information:
• Name: ${appInfo.name}
• Version: ${appInfo.version}
• Build: ${appInfo.build}

Network Status:
• Connected: ${networkStatus.connected ? 'Yes' : 'No'}
• Connection Type: ${networkStatus.connectionType}`

    try {
      await Share.share({
        title: 'Device Dashboard Info',
        text: info,
        dialogTitle: 'Share Device Information'
      })
    } catch (error) {
      console.error('Error sharing:', error)
    }
  }

  // Initialize data and listeners
  useEffect(() => {
    // Generate session ID
    setSessionId(generateSessionId())

    // Load initial data
    loadDeviceInfo()
    loadAppInfo()
    loadNetworkStatus()

    // Set up network status listener for real-time updates
    const networkListener = Network.addListener('networkStatusChange', (status) => {
      const connectionType = getConnectionTypeDisplay(status.connectionType, status.connected)
      setNetworkStatus({
        connected: status.connected,
        connectionType: connectionType
      })
    })

    // Add browser online/offline listeners for web platform
    const handleOnline = () => {
      setNetworkStatus(prev => ({
        connected: true,
        connectionType: getConnectionTypeDisplay(null, true)
      }))
    }

    const handleOffline = () => {
      setNetworkStatus(prev => ({
        connected: false,
        connectionType: getConnectionTypeDisplay(null, false)
      }))
    }

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    // Cleanup listeners on unmount
    return () => {
      networkListener.remove()
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>📱 Device Dashboard</h1>
        <div className="session-info">
          <span className="session-label">Session ID:</span>
          <span className="session-id">{sessionId}</span>
        </div>
      </header>

      <main className="dashboard-content">
        <div className="info-grid">
          {/* Device Information Card */}
          <div className="info-card">
            <h2>🔧 Device Information</h2>
            <div className="info-item">
              <span className="label">Model:</span>
              <span className="value">{deviceInfo.model}</span>
            </div>
            <div className="info-item">
              <span className="label">Platform:</span>
              <span className="value">{deviceInfo.platform}</span>
            </div>
            <div className="info-item">
              <span className="label">OS Version:</span>
              <span className="value">{deviceInfo.osVersion}</span>
            </div>
            <div className="info-item">
              <span className="label">Manufacturer:</span>
              <span className="value">{deviceInfo.manufacturer}</span>
            </div>
          </div>

          {/* App Information Card */}
          <div className="info-card">
            <h2>📦 App Information</h2>
            <div className="info-item">
              <span className="label">Name:</span>
              <span className="value">{appInfo.name}</span>
            </div>
            <div className="info-item">
              <span className="label">Version:</span>
              <span className="value">{appInfo.version}</span>
            </div>
            <div className="info-item">
              <span className="label">Build:</span>
              <span className="value">{appInfo.build}</span>
            </div>
          </div>

          {/* Network Status Card */}
          <div className="info-card">
            <h2>🌐 Network Status</h2>
            <div className="info-item">
              <span className="label">Status:</span>
              <span className={`value status ${networkStatus.connected ? 'connected' : 'disconnected'}`}>
                {networkStatus.connected ? '✅ Connected' : '❌ Disconnected'}
              </span>
            </div>
            <div className="info-item">
              <span className="label">Connection Type:</span>
              <span className="value">{networkStatus.connectionType}</span>
            </div>
          </div>
        </div>

        <div className="actions">
          <button 
            className="share-button"
            onClick={shareDeviceInfo}
          >
            📤 Share Device Info
          </button>
          <button 
            className="refresh-button"
            onClick={() => {
              loadDeviceInfo()
              loadAppInfo()
              loadNetworkStatus()
            }}
          >
            🔄 Refresh Data
          </button>
        </div>
      </main>
    </div>
  )
}

export default App
