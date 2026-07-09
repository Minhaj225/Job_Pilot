import React from 'react';
import { Document, Page, Text, View, StyleSheet, Font, Link } from '@react-pdf/renderer';
import { Profile } from '@/types';

// Create styles for ATS-friendly layout (single column, clean, standard fonts)
const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Helvetica',
    fontSize: 11,
    lineHeight: 1.5,
    color: '#000000',
  },
  header: {
    marginBottom: 20,
    textAlign: 'center',
  },
  name: {
    fontSize: 24,
    fontFamily: 'Helvetica-Bold',
    marginBottom: 5,
    textTransform: 'uppercase',
  },
  contact: {
    fontSize: 10,
    color: '#333333',
    marginBottom: 4,
  },
  section: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 13,
    fontFamily: 'Helvetica-Bold',
    textTransform: 'uppercase',
    borderBottomWidth: 1,
    borderBottomColor: '#000000',
    paddingBottom: 3,
    marginBottom: 8,
  },
  jobEntry: {
    marginBottom: 10,
  },
  jobHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  jobTitle: {
    fontFamily: 'Helvetica-Bold',
  },
  jobCompany: {
    fontFamily: 'Helvetica-Oblique',
  },
  jobDates: {
    fontSize: 10,
  },
  bulletPoint: {
    flexDirection: 'row',
    marginBottom: 2,
    paddingLeft: 10,
  },
  bullet: {
    width: 10,
  },
  bulletText: {
    flex: 1,
  },
  text: {
    fontSize: 11,
  },
});

interface ATSResumeTemplateProps {
  profile: Partial<Profile>;
}

export const ATSResumeTemplate: React.FC<ATSResumeTemplateProps> = ({ profile }) => {
  const formatPersonalContact = () => {
    const parts = [];
    if (profile.location) {
      // Ensure space after comma (e.g. "Thrissur,Kerala" -> "Thrissur, Kerala")
      parts.push(profile.location.replace(/,([^\s])/g, ', $1'));
    }
    if (profile.phone) parts.push(profile.phone);
    if (profile.email) parts.push(profile.email);
    return parts.join('  •  ');
  };

  const renderLinks = () => {
    const links = [];
    if (profile.linkedin_url) links.push({ label: 'LinkedIn', url: profile.linkedin_url });
    if (profile.portfolio_url) links.push({ label: 'Portfolio', url: profile.portfolio_url });
    if (profile.github_url) links.push({ label: 'GitHub', url: profile.github_url });
    
    if (links.length === 0) return null;

    return (
      <Text style={{ ...styles.contact, marginTop: 2 }}>
        {links.map((link, index) => (
          <React.Fragment key={link.label}>
            <Link src={link.url} style={{ color: '#333333', textDecoration: 'none' }}>
              {link.label}
            </Link>
            {index < links.length - 1 && '  •  '}
          </React.Fragment>
        ))}
      </Text>
    );
  };

  const renderResponsibilities = (text?: string) => {
    if (!text) return null;
    // Split by newlines or bullets if the text comes back as a block
    const points = text.split(/\n|•/).map(p => p.trim()).filter(p => p.length > 0);
    return points.map((point, index) => (
      <View key={index} style={styles.bulletPoint}>
        <Text style={styles.bullet}>•</Text>
        <Text style={styles.bulletText}>{point}</Text>
      </View>
    ));
  };

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.name}>{profile.full_name || 'Your Name'}</Text>
          {formatPersonalContact() && <Text style={styles.contact}>{formatPersonalContact()}</Text>}
          {renderLinks()}
        </View>

        {/* Skills Section */}
        {profile.skills && profile.skills.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Skills & Expertise</Text>
            <Text style={styles.text}>{profile.skills.join(' • ')}</Text>
          </View>
        )}

        {/* Projects Section */}
        {profile.projects && profile.projects.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Projects</Text>
            {profile.projects.map((project, index) => (
              <View key={index} style={styles.jobEntry}>
                <View style={styles.jobHeader}>
                  <Text style={styles.jobTitle}>
                    {project.name}
                    {project.link ? (
                      <Link src={project.link} style={{ color: '#333333', textDecoration: 'none', fontFamily: 'Helvetica' }}>
                        {' - '}{project.link}
                      </Link>
                    ) : null}
                  </Text>
                </View>
                <Text style={styles.jobCompany}>{project.technologies}</Text>
                <View style={{ marginTop: 4 }}>
                  <Text style={styles.text}>{project.description}</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Experience Section */}
        {profile.work_experience && profile.work_experience.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Professional Experience</Text>
            {profile.work_experience.map((job, index) => (
              <View key={index} style={styles.jobEntry}>
                <View style={styles.jobHeader}>
                  <Text style={styles.jobTitle}>{job.title}</Text>
                  <Text style={styles.jobDates}>
                    {job.startDate} - {job.current ? 'Present' : job.endDate}
                  </Text>
                </View>
                <Text style={styles.jobCompany}>{job.company}</Text>
                <View style={{ marginTop: 4 }}>
                  {renderResponsibilities(job.responsibilities)}
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Education Section */}
        {profile.education && profile.education.degree && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Education</Text>
            <View style={styles.jobHeader}>
              <Text style={styles.jobTitle}>
                {profile.education.degree === 'high_school' ? 'High School Diploma' :
                 profile.education.degree === 'associate' ? 'Associate Degree' :
                 profile.education.degree === 'bachelor' ? "Bachelor's Degree" :
                 profile.education.degree === 'master' ? "Master's Degree" :
                 profile.education.degree === 'phd' ? 'PhD' : profile.education.degree} 
                 {profile.education.field ? ` in ${profile.education.field}` : ''}
              </Text>
              <Text style={styles.jobDates}>{profile.education.graduationYear}</Text>
            </View>
            <Text style={styles.jobCompany}>{profile.education.institution}</Text>
          </View>
        )}
      </Page>
    </Document>
  );
};

export default ATSResumeTemplate;
