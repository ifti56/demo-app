export function DashboardButton() {
    return (
        <>
            {/* DEMO-INTENTIONAL-START */}
            <button className="dashboard-btn disabled" disabled>
                Dashboard (Disabled in Demo)
            </button>
            {/* DEMO-INTENTIONAL-END */}

            {/* Demo should still receive internal UI changes  
                if the styling or text around this button changes in main */}
        </>
    );
}
