import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@ellucian/react-design-system/core/styles';
import { Typography, Button, CircularProgress } from '@ellucian/react-design-system/core';
import { useCardControl } from '@ellucian/experience-extension-utils';

const styles = () => ({
    cardRoot: {
        padding: '20px',
        boxSizing: 'border-box',
        backgroundColor: '#FFFFFF',
        fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    headerRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '16px'
    },
    titleGroup: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
    },
    iconBadge: {
        width: '32px',
        height: '32px',
        borderRadius: '8px',
        background: 'linear-gradient(135deg, #0052CC 0%, #2684FF 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#FFFFFF',
        fontSize: '16px',
        boxShadow: '0 2px 6px rgba(0, 82, 204, 0.25)'
    },
    statusPillWarning: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        background: 'linear-gradient(180deg, #FFFDF5 0%, #FFF8E6 100%)',
        color: '#B76E00',
        border: '1px solid #FFE399',
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '7px',
        fontWeight: 700,
        letterSpacing: '0.5px',
        textTransform: 'uppercase'
    },
    pulseDot: {
        width: '6px',
        height: '6px',
        borderRadius: '50%',
        fontSize:'10px',
        backgroundColor: '#FFAB00',
        boxShadow: '0 0 0 2px rgba(255, 171, 0, 0.3)'
    },
    balanceHero: {
        background: 'linear-gradient(145deg, #F8FAFC 0%, #F1F5F9 100%)',
        border: '1px solid #E2E8F0',
        borderRadius: '12px',
        padding: '16px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '16px'
    },
    balanceAmount: {
        fontSize: '20px',
        fontWeight: 800,
        color: '#0F172A',
        letterSpacing: '-0.5px',
        margin: '2px 0 0 0',
        lineHeight: 1.1
    },
    deadlineBadge: {
        textAlign: 'right',
        background: '#FFFFFF',
        padding: '8px 12px',
        borderRadius: '8px',
        border: '1px solid #CBD5E1',
        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.04)',
        fontSize: '11px'
    },
    daysLeftText: {
        fontSize: '9px',
        fontWeight: 700,
        color: '#D97706',
        display: 'block',
        marginTop: '2px'
    },
    progressSection: {
        marginBottom: '16px'
    },
    progressBarTrack: {
        display: 'flex',
        height: '8px',
        borderRadius: '6px',
        overflow: 'hidden',
        backgroundColor: '#E2E8F0',
        marginTop: '6px'
    },
    segDisbursed: {
        backgroundColor: '#10B981', // green
        height: '100%'
    },
    segAnticipated: {
        backgroundColor: '#3B82F6', // blue
        height: '100%'
    },
    legendRow: {
        display: 'flex',
        gap: '12px',
        marginTop: '6px',
        fontSize: '11px',
        color: '#64748B'
    },
    legendItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '4px'
    },
    legendDotGreen: {
        width: '6px',
        height: '6px',
        borderRadius: '50%',
        backgroundColor: '#10B981'
    },
    legendDotBlue: {
        width: '6px',
        height: '6px',
        borderRadius: '50%',
        backgroundColor: '#3B82F6'
    },
    coachContainer: {
        position: 'relative',
        background: 'linear-gradient(135deg, #F0F7FF 0%, #F5F3FF 100%)',
        border: '1px solid #DBEAFE',
        borderRadius: '12px',
        padding: '12px 14px',
        marginBottom: '16px',
        display: 'flex',
        gap: '10px'
    },
    coachIconBubble: {
        width: '28px',
        height: '28px',
        borderRadius: '50%',
        background: '#FFFFFF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 2px 4px rgba(37, 99, 235, 0.12)',
        flexShrink: 0,
        fontSize: '14px'
    },
    actionsRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingTop: '12px',
        borderTop: '1px solid #F1F5F9'
    },
    primaryBtn: {
        background: 'linear-gradient(180deg, #0052CC 0%, #0747A6 100%) !important',
        color: '#FFFFFF !important',
        borderRadius: '8px !important',
        fontWeight: '600 !important',
        textTransform: 'none !important',
        boxShadow: '0 2px 4px rgba(0, 82, 204, 0.2) !important'
    },
    linkBtn: {
        color: '#0052CC !important',
        fontWeight: '600 !important',
        textTransform: 'none !important'
    }
});

const DUMMY_FINANCIAL_DATA = {
    readinessStatus: 'ACTION_NEEDED',
    accountSummary: {
        term: 'Fall 2026',
        currentCharges: 12000,
        disbursedAid: 5000,
        anticipatedAid: 3000,
        netBalanceDue: 4000,
        paymentDeadline: 'December 24, 2026',
        daysRemaining: 7
    },
    aiCoachInsight:
        'Your financial aid currently covers 67% of charges ($8,000). Setting up a 2-part installment plan for the remaining $4,000 will prevent holds on Spring registration.',
    actionLinks: {
        paymentPlanUrl: 'https://banner-ssb.institution.edu/StudentSelfService'
    }
};

const SmartHealthCoachCard = ({ classes }) => {
    const { navigateToPage } = useCardControl();
    const [loading] = useState(false);
    const [data] = useState(DUMMY_FINANCIAL_DATA);

    if (loading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '220px' }}>
                <CircularProgress />
            </div>
        );
    }

    const { accountSummary, aiCoachInsight, actionLinks } = data;
    const disbursedPct = (accountSummary.disbursedAid / accountSummary.currentCharges) * 100;
    const anticipatedPct = (accountSummary.anticipatedAid / accountSummary.currentCharges) * 100;
    const totalCoveredPct = Math.round(disbursedPct + anticipatedPct);

    const handleViewDetails = () => {
        if (typeof navigateToPage === 'function') {
            navigateToPage({ route: '/' });
        } else {
            window.location.hash = '#/';
        }
    };

    return (
        <div className={classes.cardRoot}>
            {/* Header */}
            <div className={classes.headerRow}>
                <div className={classes.titleGroup}>
                    <div className={classes.iconBadge}>💳</div>
                    <div>
                        <Typography variant="h4" style={{ margin: 0, fontWeight: 700, color: '#0F172A', fontSize: '15px' }}>
                            Financial Health
                        </Typography>
                        <span style={{ fontSize: '11px', color: '#64748B' }}>{accountSummary.term}</span>
                    </div>
                </div>
                <div className={classes.statusPillWarning}>
                    <div className={classes.pulseDot} />
                    Action Needed
                </div>
            </div>

            {/* Net Balance Hero Box */}
            <div className={classes.balanceHero}>
                <div>
                    <span style={{ fontSize: '9px', fontWeight: 600, color: '#64748B', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                        Net Out-of-Pocket
                    </span>
                    <div className={classes.balanceAmount}>
                        ${accountSummary.netBalanceDue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </div>
                </div>

                <div className={classes.deadlineBadge}>
                    <span style={{ fontSize: '8px', color: '#64748B', textTransform: 'uppercase', fontWeight: 600, display: 'block' }}>
                        Due Date
                    </span>
                    <span style={{ fontSize: '10px', fontWeight: 700, color: '#0F172A' }}>
                        {accountSummary.paymentDeadline}
                    </span>
                    <span className={classes.daysLeftText}>
                        ⏳ {accountSummary.daysRemaining} days remaining
                    </span>
                </div>
            </div>

            {/* Multi-tier Aid Coverage Bar */}
            <div className={classes.progressSection}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: '#334155' }}>Aid & Coverage</span>
                    <span style={{ fontSize: '12px', fontWeight: 700, color: '#0052CC' }}>{totalCoveredPct}% covered</span>
                </div>
                <div className={classes.progressBarTrack}>
                    <div className={classes.segDisbursed} style={{ width: `${disbursedPct}%` }} title={`Disbursed: $${accountSummary.disbursedAid}`} />
                    <div className={classes.segAnticipated} style={{ width: `${anticipatedPct}%` }} title={`Anticipated: $${accountSummary.anticipatedAid}`} />
                </div>
                <div className={classes.legendRow}>
                    <div className={classes.legendItem}>
                        <div className={classes.legendDotGreen} /> Disbursed ($5k)
                    </div>
                    <div className={classes.legendItem}>
                        <div className={classes.legendDotBlue} /> Pending ($3k)
                    </div>
                </div>
            </div>

            {/* AI Assistant Pill */}
            <div className={classes.coachContainer}>
                <div className={classes.coachIconBubble}>✨</div>
                <div>
                    <span style={{ fontSize: '11px', fontWeight: 700, color: '#2563EB', textTransform: 'uppercase', letterSpacing: '0.4px', display: 'block' }}>
                        AI Financial Coach
                    </span>
                    <p style={{ margin: '2px 0 0 0', fontSize: '12px', color: '#334155', lineHeight: '1.45' }}>
                        {aiCoachInsight}
                    </p>
                </div>
            </div>
        </div>
    );
};

SmartHealthCoachCard.propTypes = {
    classes: PropTypes.object.isRequired
};

export default withStyles(styles)(SmartHealthCoachCard);