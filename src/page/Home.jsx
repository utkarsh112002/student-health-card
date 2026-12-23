import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@ellucian/react-design-system/core/styles';
import { Typography, Button } from '@ellucian/react-design-system/core';
import { usePageControl } from '@ellucian/experience-extension-utils';

const styles = () => ({
    pageWrapper: {
        maxWidth: '1180px',
        margin: '0 auto',
        padding: '28px 24px 60px 24px',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
        color: '#0F172A',
        boxSizing: 'border-box'
    },
    backLink: {
        background: 'none',
        border: 'none',
        color: '#64748B',
        fontSize: '13px',
        fontWeight: 600,
        cursor: 'pointer',
        padding: 0,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        marginBottom: '16px',
        transition: 'color 0.2s',
        '&:hover': {
            color: '#0052CC'
        }
    },
    pageHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '24px',
        flexWrap: 'wrap',
        gap: '16px'
    },
    title: {
        fontSize: '28px !important',
        fontWeight: '800 !important',
        letterSpacing: '-0.7px',
        color: '#0F172A !important',
        margin: '0 0 6px 0 !important'
    },
    subtitle: {
        fontSize: '14px',
        color: '#64748B',
        margin: 0
    },
    bannerUrgent: {
        background: 'linear-gradient(90deg, #FFFBEB 0%, #FEF3C7 100%)',
        border: '1px solid #FDE68A',
        borderRadius: '12px',
        padding: '16px 20px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '28px',
        boxShadow: '0 2px 6px rgba(245, 158, 11, 0.08)',
        flexWrap: 'wrap',
        gap: '12px'
    },
    tabsPillContainer: {
        display: 'inline-flex',
        backgroundColor: '#F1F5F9',
        borderRadius: '10px',
        padding: '4px',
        marginBottom: '28px',
        border: '1px solid #E2E8F0'
    },
    tabPill: {
        background: 'none',
        border: 'none',
        padding: '8px 18px',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '13px',
        fontWeight: 600,
        color: '#64748B',
        transition: 'all 0.2s ease'
    },
    tabPillActive: {
        backgroundColor: '#FFFFFF',
        color: '#0052CC',
        boxShadow: '0 2px 5px rgba(0, 0, 0, 0.08)'
    },
    twoColLayout: {
        display: 'grid',
        gridTemplateColumns: '1.4fr 1fr',
        gap: '24px',
        '@media (max-width: 860px)': {
            gridTemplateColumns: '1fr'
        }
    },
    modernCard: {
        backgroundColor: '#FFFFFF',
        border: '1px solid #E2E8F0',
        borderRadius: '14px',
        padding: '24px',
        boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)'
    },
    cardHeading: {
        fontSize: '18px !important',
        fontWeight: '700 !important',
        color: '#0F172A !important',
        marginBottom: '18px !important'
    },
    ledgerTable: {
        width: '100%',
        borderCollapse: 'collapse',
        fontSize: '14px'
    },
    thCell: {
        textAlign: 'left',
        padding: '10px 0',
        color: '#64748B',
        fontSize: '12px',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.5px',
        borderBottom: '1px solid #E2E8F0'
    },
    tdCell: {
        padding: '14px 0',
        borderBottom: '1px solid #F1F5F9',
        color: '#334155'
    },
    tdRight: {
        textAlign: 'right'
    },
    totalRow: {
        borderTop: '2px solid #0F172A',
        borderBottom: '2px solid #0F172A'
    },
    recommendationItem: {
        display: 'flex',
        gap: '12px',
        padding: '14px',
        borderRadius: '10px',
        backgroundColor: '#F8FAFC',
        border: '1px solid #E2E8F0',
        marginBottom: '12px'
    },
    recNumber: {
        width: '24px',
        height: '24px',
        borderRadius: '50%',
        backgroundColor: '#0052CC',
        color: '#FFFFFF',
        fontSize: '12px',
        fontWeight: 700,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0
    },
    scholarshipGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        gap: '20px'
    },
    scholarshipCard: {
        backgroundColor: '#FFFFFF',
        border: '1px solid #E2E8F0',
        borderRadius: '14px',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxShadow: '0 4px 10px rgba(0, 0, 0, 0.03)',
        transition: 'transform 0.15s, box-shadow 0.15s',
        '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 8px 18px rgba(0, 0, 0, 0.06)'
        }
    },
    awardChip: {
        backgroundColor: '#EFF6FF',
        color: '#1D4ED8',
        border: '1px solid #BFDBFE',
        padding: '4px 10px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: 700
    },
    primaryActionBtn: {
        background: 'linear-gradient(180deg, #0052CC 0%, #0747A6 100%) !important',
        color: '#FFFFFF !important',
        borderRadius: '8px !important',
        fontWeight: '600 !important',
        textTransform: 'none !important',
        boxShadow: '0 2px 4px rgba(0, 82, 204, 0.2) !important'
    },
    secondaryActionBtn: {
        borderRadius: '8px !important',
        fontWeight: '600 !important',
        textTransform: 'none !important',
        border: '1px solid #CBD5E1 !important',
        color: '#ffffff !important'
    }
});

const TABS = [
    { id: 0, label: 'Financial Summary' },
    { id: 1, label: 'Awards & Aid' },
    { id: 2, label: 'Matched Scholarships (2)' }
];

const SCHOLARSHIPS = [
    {
        title: "Dean's Academic Completion Grant",
        award: '$1,000 - $2,500',
        deadline: 'January 15, 2027',
        reason: 'Matches senior standing and cumulative GPA (3.65). Available for Fall graduation candidates.',
        portalUrl: 'https://institution.scholarships.edu/deans-grant'
    },
    {
        title: 'Alumni Association STEM Leadership Award',
        award: '$1,500',
        deadline: 'February 1, 2027',
        reason: 'Matches enrollment in Computer Science and in-state residency status.',
        portalUrl: 'https://institution.scholarships.edu/stem-award'
    }
];

const HomePage = ({ classes }) => {
    const { setPageTitle } = usePageControl();
    const [selectedTab, setSelectedTab] = useState(0);

    if (typeof setPageTitle === 'function') {
        setPageTitle('Financial Health & Aid Planner');
    }

    return (
        <div className={classes.pageWrapper}>
            {/* Back Button */}
            <button
                type="button"
                className={classes.backLink}
                onClick={() => window.history.back()}
            >
                ← Back to Dashboard
            </button>

            {/* Header */}
            <div className={classes.pageHeader}>
                <div>
                    <Typography className={classes.title}>Financial Health & Aid Planner</Typography>
                    <p className={classes.subtitle}>
                        Real-time student billing statement, anticipated disbursements, and personalized financial coaching.
                    </p>
                </div>
            </div>

            {/* Urgent Notification Banner */}
            <div className={classes.bannerUrgent}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '20px' }}>⚠️</span>
                    <div>
                        <strong style={{ color: '#92400E', fontSize: '14px' }}>
                            Action Required for Fall 2026
                        </strong>
                        <div style={{ color: '#78350F', fontSize: '13px' }}>
                            Your remaining balance of $4,000.00 is due on <strong>December 24, 2026</strong>.
                        </div>
                    </div>
                </div>
                <Button
                    className={classes.primaryActionBtn}
                    size="small"
                    onClick={() => window.open('https://banner-ssb.institution.edu/StudentSelfService', '_blank')}
                >
                    Enroll in Payment Plan
                </Button>
            </div>

            {/* Modern Tab Selector */}
            <div className={classes.tabsPillContainer}>
                {TABS.map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        className={`${classes.tabPill} ${selectedTab === tab.id ? classes.tabPillActive : ''}`}
                        onClick={() => setSelectedTab(tab.id)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* TAB 0: FINANCIAL SUMMARY */}
            {selectedTab === 0 && (
                <div className={classes.twoColLayout}>
                    {/* Left: Ledger Statement */}
                    <div className={classes.modernCard}>
                        <Typography className={classes.cardHeading}>Account Breakdown (Fall 2026)</Typography>
                        <table className={classes.ledgerTable}>
                            <thead>
                                <tr>
                                    <th className={classes.thCell}>Description</th>
                                    <th className={`${classes.thCell} ${classes.tdRight}`}>Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td className={classes.tdCell}>Tuition & Mandatory Campus Fees</td>
                                    <td className={`${classes.tdCell} ${classes.tdRight}`}>$10,500.00</td>
                                </tr>
                                <tr>
                                    <td className={classes.tdCell}>Course & Laboratory Fees</td>
                                    <td className={`${classes.tdCell} ${classes.tdRight}`}>$1,500.00</td>
                                </tr>
                                <tr>
                                    <td className={classes.tdCell}>Federal Pell Grant (Disbursed)</td>
                                    <td className={`${classes.tdCell} ${classes.tdRight}`} style={{ color: '#059669', fontWeight: 600 }}>
                                        -$5,000.00
                                    </td>
                                </tr>
                                <tr>
                                    <td className={classes.tdCell}>Institutional Merit Award (Anticipated)</td>
                                    <td className={`${classes.tdCell} ${classes.tdRight}`} style={{ color: '#2563EB', fontWeight: 600 }}>
                                        -$3,000.00
                                    </td>
                                </tr>
                                <tr className={classes.totalRow}>
                                    <td className={classes.tdCell} style={{ fontWeight: 800, fontSize: '15px' }}>
                                        Net Out-of-Pocket Due
                                    </td>
                                    <td className={`${classes.tdCell} ${classes.tdRight}`} style={{ fontWeight: 800, fontSize: '16px', color: '#DC2626' }}>
                                        $4,000.00
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    {/* Right: Coach Recommendations */}
                    <div className={classes.modernCard}>
                        <Typography className={classes.cardHeading}>💡 Coach Action Plan</Typography>

                        <div className={classes.recommendationItem}>
                            <div className={classes.recNumber}>1</div>
                            <div>
                                <strong style={{ fontSize: '13px', color: '#0F172A' }}>Split balance into installments</strong>
                                <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: '#64748B', lineHeight: '1.4' }}>
                                    Enrolling in a 2-part installment plan avoids registration holds for Spring semester.
                                </p>
                            </div>
                        </div>

                        <div className={classes.recommendationItem}>
                            <div className={classes.recNumber}>2</div>
                            <div>
                                <strong style={{ fontSize: '13px', color: '#0F172A' }}>Accept pending work-study</strong>
                                <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: '#64748B', lineHeight: '1.4' }}>
                                    You have $2,000 in offered work-study awaiting acceptance in Banner Self-Service.
                                </p>
                            </div>
                        </div>

                        <div className={classes.recommendationItem}>
                            <div className={classes.recNumber}>3</div>
                            <div>
                                <strong style={{ fontSize: '13px', color: '#0F172A' }}>Apply for completion grant</strong>
                                <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: '#64748B', lineHeight: '1.4' }}>
                                    2 matched institutional scholarships have open windows ending January 15.
                                </p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px' }}>
                            <Button
                                className={classes.primaryActionBtn}
                                fullWidth
                                onClick={() => window.open('https://banner-ssb.institution.edu/StudentSelfService', '_blank')}
                            >
                                Set Up Payment Plan
                            </Button>
                            <Button
                                className={classes.secondaryActionBtn}
                                fullWidth
                                onClick={() => {
                                    window.location.href = 'mailto:finaid-advising@institution.edu?subject=Financial%20Aid%20Advising';
                                }}
                            >
                                Contact Financial Aid Advisor
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* TAB 1: AWARDS & AID */}
            {selectedTab === 1 && (
                <div className={classes.modernCard}>
                    <Typography className={classes.cardHeading}>2026-2027 Award Status & Verification</Typography>
                    <table className={classes.ledgerTable}>
                        <thead>
                            <tr>
                                <th className={classes.thCell}>Fund Description</th>
                                <th className={classes.thCell}>Status</th>
                                <th className={`${classes.thCell} ${classes.tdRight}`}>Offered</th>
                                <th className={`${classes.thCell} ${classes.tdRight}`}>Accepted</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td className={classes.tdCell}>Federal Pell Grant</td>
                                <td className={classes.tdCell}>
                                    <span style={{ background: '#ECFDF5', color: '#059669', padding: '3px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: 700 }}>
                                        Disbursed
                                    </span>
                                </td>
                                <td className={`${classes.tdCell} ${classes.tdRight}`}>$5,000.00</td>
                                <td className={`${classes.tdCell} ${classes.tdRight}`}>$5,000.00</td>
                            </tr>
                            <tr>
                                <td className={classes.tdCell}>University Merit Scholarship</td>
                                <td className={classes.tdCell}>
                                    <span style={{ background: '#EFF6FF', color: '#2563EB', padding: '3px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: 700 }}>
                                        Authorized
                                    </span>
                                </td>
                                <td className={`${classes.tdCell} ${classes.tdRight}`}>$3,000.00</td>
                                <td className={`${classes.tdCell} ${classes.tdRight}`}>$3,000.00</td>
                            </tr>
                            <tr>
                                <td className={classes.tdCell}>Federal Work-Study (FWS)</td>
                                <td className={classes.tdCell}>
                                    <span style={{ background: '#FFFBEB', color: '#D97706', padding: '3px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: 700 }}>
                                        Action Required
                                    </span>
                                </td>
                                <td className={`${classes.tdCell} ${classes.tdRight}`}>$2,000.00</td>
                                <td className={`${classes.tdCell} ${classes.tdRight}`}>$0.00</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            )}

            {/* TAB 2: RECOMMENDED SCHOLARSHIPS */}
            {selectedTab === 2 && (
                <div>
                    <p style={{ margin: '0 0 20px 0', fontSize: '14px', color: '#64748B' }}>
                        The following scholarships match your college, major (Computer Science), and cumulative GPA (3.65):
                    </p>
                    <div className={classes.scholarshipGrid}>
                        {SCHOLARSHIPS.map((sch, idx) => (
                            <div key={idx} className={classes.scholarshipCard}>
                                <div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                                        <Typography style={{ fontSize: '16px', fontWeight: 700, color: '#0F172A', margin: 0 }}>
                                            {sch.title}
                                        </Typography>
                                        <span className={classes.awardChip}>{sch.award}</span>
                                    </div>
                                    <p style={{ fontSize: '13px', color: '#475569', lineHeight: '1.45', margin: '0 0 12px 0' }}>
                                        {sch.reason}
                                    </p>
                                    <div style={{ fontSize: '12px', color: '#64748B', marginBottom: '20px' }}>
                                        📅 Deadline: <strong style={{ color: '#0F172A' }}>{sch.deadline}</strong>
                                    </div>
                                </div>
                                <Button
                                    className={classes.secondaryActionBtn}
                                    size="small"
                                    onClick={() => window.open(sch.portalUrl, '_blank', 'noopener,noreferrer')}
                                >
                                    Apply via Portal ↗
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

HomePage.propTypes = {
    classes: PropTypes.object.isRequired
};

export default withStyles(styles)(HomePage);