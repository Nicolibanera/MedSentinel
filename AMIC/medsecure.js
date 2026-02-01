// Medical Device Inventory for AMIC Diagnostic Center
const medicalDevices = [
    {
        id: 'device-001',
        name: 'MRI Scanner 1.5T',
        type: 'mri',
        manufacturer: 'Siemens Healthineers',
        model: 'MAGNETOM Aera',
        department: 'Radiology',
        location: 'Room 1, Imaging Department',
        ipAddress: '192.168.1.101',
        os: 'Windows 10 IoT Enterprise',
        status: 'online',
        riskLevel: 'critical',
        vulnerabilities: 8,
        criticalVulns: 3,
        highVulns: 4,
        mediumVulns: 1,
        lastScanned: '2 hours ago',
        networkSegment: 'Clinical Imaging',
        serialNumber: 'SIE-MRI-2023-001',
        macAddress: '00:1A:2B:3C:4D:5E',
        firmware: 'v2.5.1',
        ports: '445, 3389, 8080',
        protocols: 'DICOM, HL7, DIMSE',
        recommendations: [
            'Apply manufacturer patch for CVE-2023-1234',
            'Disable unnecessary network services',
            'Implement stricter firewall rules',
            'Schedule emergency maintenance window'
        ]
    },
    {
        id: 'device-002',
        name: 'CT Scanner 64-Slice',
        type: 'ct',
        manufacturer: 'GE Healthcare',
        model: 'Revolution EVO',
        department: 'Radiology',
        location: 'Room 2, Imaging Department',
        ipAddress: '192.168.1.102',
        os: 'Windows 7 Embedded',
        status: 'online',
        riskLevel: 'critical',
        vulnerabilities: 12,
        criticalVulns: 4,
        highVulns: 5,
        mediumVulns: 3,
        lastScanned: '1 hour ago',
        networkSegment: 'Clinical Imaging',
        serialNumber: 'GE-CT-2022-045',
        macAddress: '00:2B:3C:4D:5E:6F',
        firmware: 'v1.8.2',
        ports: '139, 445, 3389',
        protocols: 'DICOM, HL7',
        recommendations: [
            'Urgent: Operating system end of life',
            'Contact manufacturer for upgrade path',
            'Isolate from general network',
            'Implement compensating controls'
        ]
    },
    {
        id: 'device-003',
        name: 'Digital X-Ray System',
        type: 'xray',
        manufacturer: 'Philips',
        model: 'DigitalDiagnost C50',
        department: 'Radiology',
        location: 'Room 3, Imaging Department',
        ipAddress: '192.168.1.103',
        os: 'Windows 10 IoT',
        status: 'maintenance',
        riskLevel: 'high',
        vulnerabilities: 5,
        criticalVulns: 1,
        highVulns: 2,
        mediumVulns: 2,
        lastScanned: '4 hours ago',
        networkSegment: 'Clinical Imaging'
    },
    {
        id: 'device-004',
        name: 'Ultrasound System',
        type: 'ultrasound',
        manufacturer: 'Samsung',
        model: 'HS70A',
        department: 'General Imaging',
        location: 'Room 4, Ultrasound Suite',
        ipAddress: '192.168.1.104',
        os: 'Android 8.0',
        status: 'online',
        riskLevel: 'medium',
        vulnerabilities: 3,
        criticalVulns: 0,
        highVulns: 1,
        mediumVulns: 2,
        lastScanned: '3 hours ago',
        networkSegment: 'Clinical Network'
    },
    {
        id: 'device-005',
        name: 'Hematology Analyzer',
        type: 'analyzer',
        manufacturer: 'Sysmex',
        model: 'XN-1000',
        department: 'Laboratory',
        location: 'Main Lab, Hematology Section',
        ipAddress: '192.168.2.101',
        os: 'Windows XP Embedded',
        status: 'online',
        riskLevel: 'critical',
        vulnerabilities: 15,
        criticalVulns: 6,
        highVulns: 5,
        mediumVulns: 4,
        lastScanned: '6 hours ago',
        networkSegment: 'Laboratory Network'
    },
    {
        id: 'device-006',
        name: 'Chemistry Analyzer',
        type: 'analyzer',
        manufacturer: 'Beckman Coulter',
        model: 'AU5800',
        department: 'Laboratory',
        location: 'Main Lab, Chemistry Section',
        ipAddress: '192.168.2.102',
        os: 'Windows 7 Professional',
        status: 'online',
        riskLevel: 'high',
        vulnerabilities: 8,
        criticalVulns: 2,
        highVulns: 4,
        mediumVulns: 2,
        lastScanned: '5 hours ago',
        networkSegment: 'Laboratory Network'
    },
    {
        id: 'device-007',
        name: 'Patient Monitor',
        type: 'monitor',
        manufacturer: 'Philips',
        model: 'IntelliVue MX800',
        department: 'ICU',
        location: 'ICU Bed 1',
        ipAddress: '192.168.3.101',
        os: 'VxWorks 6.9',
        status: 'online',
        riskLevel: 'medium',
        vulnerabilities: 2,
        criticalVulns: 0,
        highVulns: 1,
        mediumVulns: 1,
        lastScanned: '2 hours ago',
        networkSegment: 'Patient Monitoring'
    },
    {
        id: 'device-008',
        name: 'PACS Server',
        type: 'server',
        manufacturer: 'Agfa HealthCare',
        model: 'Enterprise Imaging',
        department: 'IT Department',
        location: 'Server Room',
        ipAddress: '192.168.10.101',
        os: 'Windows Server 2019',
        status: 'online',
        riskLevel: 'high',
        vulnerabilities: 6,
        criticalVulns: 1,
        highVulns: 3,
        mediumVulns: 2,
        lastScanned: '1 hour ago',
        networkSegment: 'Administrative'
    }
];

// Vulnerability Database
const vulnerabilities = [
    {
        id: 'vuln-001',
        cveId: 'CVE-2023-1234',
        title: 'Siemens MRI Scanner Remote Code Execution',
        description: 'A vulnerability in Siemens MAGNETOM MRI scanners allows remote attackers to execute arbitrary code via crafted DICOM packets.',
        cvssScore: 9.8,
        severity: 'critical',
        affectedDevices: '3',
        discoveryDate: '2024-01-15',
        status: 'open',
        vector: 'Network',
        complexity: 'Low',
        privilegesRequired: 'None',
        userInteraction: 'None',
        confidentialityImpact: 'High',
        integrityImpact: 'High',
        availabilityImpact: 'High',
        affectedDevicesList: ['MRI Scanner 1.5T', 'MRI Scanner 3.0T'],
        remediation: [
            'Apply Siemens Security Patch SSA-123456',
            'Implement network segmentation',
            'Disable unused DICOM services',
            'Update to firmware version 2.6.0'
        ]
    },
    {
        id: 'vuln-002',
        cveId: 'CVE-2023-5678',
        title: 'GE CT Scanner Authentication Bypass',
        description: 'Improper authentication in GE Revolution CT scanners allows unauthorized access to patient data and system configuration.',
        cvssScore: 8.5,
        severity: 'high',
        affectedDevices: '2',
        discoveryDate: '2024-01-20',
        status: 'in-progress',
        vector: 'Network',
        complexity: 'Medium',
        privilegesRequired: 'None',
        userInteraction: 'None'
    },
    {
        id: 'vuln-003',
        cveId: 'CVE-2023-9012',
        title: 'Windows XP Embedded End-of-Life',
        description: 'Devices running Windows XP Embedded are no longer receiving security updates, making them vulnerable to known exploits.',
        cvssScore: 9.0,
        severity: 'critical',
        affectedDevices: '5',
        discoveryDate: '2024-01-10',
        status: 'open'
    },
    {
        id: 'vuln-004',
        cveId: 'CVE-2023-3456',
        title: 'Sysmex Analyzer Default Credentials',
        description: 'Sysmex hematology analyzers ship with default administrative credentials that are not changed during installation.',
        cvssScore: 7.2,
        severity: 'high',
        affectedDevices: '3',
        discoveryDate: '2024-01-25',
        status: 'resolved'
    },
    {
        id: 'vuln-005',
        cveId: 'CVE-2023-7890',
        title: 'DICOM Protocol Buffer Overflow',
        description: 'Buffer overflow vulnerability in DICOM protocol implementation affects multiple imaging devices.',
        cvssScore: 8.8,
        severity: 'critical',
        affectedDevices: '8',
        discoveryDate: '2024-02-01',
        status: 'open'
    }
];

// Security Alerts
const securityAlerts = [
    {
        id: 'alert-001',
        title: 'Critical Vulnerability Detected',
        description: 'MRI Scanner has 3 critical vulnerabilities requiring immediate attention',
        severity: 'critical',
        time: '09:30 AM',
        device: 'MRI Scanner 1.5T',
        location: 'Radiology Department'
    },
    {
        id: 'alert-002',
        title: 'End-of-Life Operating System',
        description: 'CT Scanner running Windows 7 Embedded - No security updates available',
        severity: 'critical',
        time: '09:45 AM',
        device: 'CT Scanner 64-Slice',
        location: 'Imaging Department'
    },
    {
        id: 'alert-003',
        title: 'Unauthorized Access Attempt',
        description: 'Multiple failed login attempts detected on PACS server',
        severity: 'warning',
        time: '10:15 AM',
        device: 'PACS Server',
        location: 'Server Room'
    },
    {
        id: 'alert-004',
        title: 'Default Credentials Found',
        description: 'Lab analyzer using default administrative password',
        severity: 'high',
        time: '10:30 AM',
        device: 'Hematology Analyzer',
        location: 'Laboratory'
    }
];

// Compliance Data
const complianceData = [
    {
        id: 'audit-001',
        date: '2024-01-15',
        standard: 'Ghana Data Protection Act',
        auditor: 'Internal Audit Team',
        findings: 'Compliant with data encryption requirements',
        status: 'passed'
    },
    {
        id: 'audit-002',
        date: '2024-01-20',
        standard: 'HIPAA Security Rule',
        auditor: 'External Auditor',
        findings: 'Minor issues with access control logs',
        status: 'pending'
    },
    {
        id: 'audit-003',
        date: '2024-01-25',
        standard: 'NIST Cybersecurity Framework',
        auditor: 'Internal Audit Team',
        findings: 'Compliant with risk assessment requirements',
        status: 'passed'
    }
];