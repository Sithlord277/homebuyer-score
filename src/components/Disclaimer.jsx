export default function Disclaimer() {
  return (
    <footer className="disclaimer">
      <div className="container">
        <p>
          This score is for educational purposes only and is not a loan approval, pre-approval, or
          commitment to lend. Actual loan eligibility depends on a full loan application, credit
          review, income, assets, debts, property type, occupancy, loan program, and underwriting
          guidelines. Astin Mortgage is an equal housing lender.
        </p>
        <p className="disclaimer-copyright">
          &copy; {new Date().getFullYear()} Astin Mortgage. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
