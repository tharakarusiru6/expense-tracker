import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useAuth } from '../context/AuthContext';
import { getExpenses, addExpense, deleteExpense, updateIncome } from '../utils/api';

/**
 * Styled Components for Dashboard Layout
 */
const Page = styled.div`
  background: #ffffff;
  min-height: 100vh;
  padding: 24px 32px;
  max-width: 1200px;
  margin: 0 auto;
`;

/**
 * Header Section
 */
const TopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
`;

const AppTitle = styled.h1`
  font-size: 28px;
  font-weight: bold;
  color: #111111;
`;

const SignOutBtn = styled.button`
  background: #e05c5c;
  color: #ffffff;
  padding: 10px 22px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: background 0.15s;

  &:hover { background: #c94e4e; }
`;

/**
 * Summary Cards Grid
 */
const CardsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 28px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const SummaryCard = styled.div`
  background: ${({ $bg }) => $bg};
  border-radius: 8px;
  padding: 18px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 72px;
`;

const CardText = styled.span`
  font-size: 15px;
  color: #111111;
  font-weight: 400;
`;

const CardValue = styled.span`
  font-size: 15px;
  color: #111111;
  font-weight: 400;
`;

const EditButton = styled.button`
  background: #3B5BDB;
  color: #ffffff;
  padding: 7px 18px;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  margin-left: 16px;
  white-space: nowrap;
  transition: background 0.15s;

  &:hover { background: #2f4abf; }
`;

const IncomeInputInline = styled.input`
  font-size: 15px;
  color: #111111;
  border: 1px solid #3B5BDB;
  border-radius: 4px;
  padding: 4px 8px;
  width: 120px;
  background: #ffffff;
  outline: none;

  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button { -webkit-appearance: none; }
`;

/**
 * Section Headers
 */
const SectionLabel = styled.h2`
  font-size: 18px;
  font-weight: bold;
  color: #111111;
  margin-bottom: 12px;
`;

/**
 * Search Input Box
 */
const SearchBar = styled.input`
  width: 100%;
  padding: 9px 14px;
  border: 1px solid #cccccc;
  border-radius: 4px;
  font-size: 14px;
  color: #111111;
  margin-bottom: 8px;
  background: #ffffff;
  transition: border-color 0.15s;

  &:focus { border-color: #3B5BDB; outline: none; }
  &::placeholder { color: #aaaaaa; }
`;

/**
 * Transaction History Table
 */
const HistoryTable = styled.div`
  border: 1px solid #cccccc;
  border-radius: 4px;
  overflow: hidden;
  margin-bottom: 28px;
`;

const HistoryRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  border-bottom: 1px solid #dddddd;
  background: #ffffff;

  &:last-child { border-bottom: none; }
  &:hover { background: #fafafa; }
`;

const RowName = styled.span`
  font-size: 14px;
  color: #111111;
  flex: 1;
`;

const RowRight = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

/**
 * Transaction Type Indicators
 */
const CostPill = styled.span`
  background: ${({ $isIncome }) => $isIncome ? '#74c69d' : '#e07a7a'};
  color: #ffffff;
  font-size: 13px;
  font-weight: 600;
  padding: 4px 14px;
  border-radius: 999px;
  white-space: nowrap;
`;

const DeleteBtn = styled.button`
  background: none;
  border: none;
  color: #888888;
  font-size: 16px;
  cursor: pointer;
  padding: 2px 4px;
  line-height: 1;
  transition: color 0.15s;

  &:hover { color: #e05c5c; }
`;

const EmptyMsg = styled.div`
  padding: 20px;
  text-align: center;
  color: #888888;
  font-size: 14px;
`;

/**
 * Expense Entry Form
 */
const FormTitle = styled.h2`
  font-size: 18px;
  font-weight: bold;
  color: #111111;
  margin-bottom: 16px;
`;

const FormRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 16px;

  @media (max-width: 480px) { grid-template-columns: 1fr; }
`;

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const FormLabel = styled.label`
  font-size: 13px;
  color: #444444;
`;

const FormInput = styled.input`
  padding: 9px 12px;
  border: 1px solid #cccccc;
  border-radius: 4px;
  font-size: 14px;
  color: #111111;
  background: #ffffff;
  transition: border-color 0.15s;

  &:focus { border-color: #3B5BDB; outline: none; }
  &::placeholder { color: #aaaaaa; }
`;

const SaveBtn = styled.button`
  background: #3B5BDB;
  color: #ffffff;
  padding: 9px 24px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: background 0.15s;

  &:hover { background: #2f4abf; }
  &:disabled { opacity: 0.6; cursor: not-allowed; }
`;

const ErrorMsg = styled.p`
  font-size: 13px;
  color: #e05c5c;
  margin-bottom: 10px;
`;

/**
 * Dashboard Page Component
 */
const DashboardPage = () => {
  const { user, logout, updateUserIncome } = useAuth();
  const navigate = useNavigate();

  const [expenses, setExpenses] = useState([]);
  const [search, setSearch] = useState('');
  const [income, setIncome] = useState(user?.income || 0);
  const [isEditingIncome, setIsEditingIncome] = useState(false);
  const [incomeInput, setIncomeInput] = useState('');
  const [newName, setNewName] = useState('');
  const [newCost, setNewCost] = useState('');
  const [formError, setFormError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => { fetchExpenses(); }, []);
  useEffect(() => { if (user?.income !== undefined) setIncome(user.income); }, [user]);

  const fetchExpenses = async () => {
    try {
      const { data } = await getExpenses();
      setExpenses(data.expenses || []);
    } catch (err) { console.error(err); }
  };

  const totalSpent = useMemo(
    () => expenses.filter(e => e.type !== 'income').reduce((s, e) => s + e.cost, 0),
    [expenses]
  );
  const remaining = useMemo(() => income - totalSpent, [income, totalSpent]);

  const filtered = useMemo(
    () => expenses.filter(e => e.name.toLowerCase().includes(search.toLowerCase())),
    [expenses, search]
  );

  const handleIncomeToggle = () => {
    if (isEditingIncome) {
      const val = parseFloat(incomeInput);
      if (isNaN(val) || val < 0) return;
      updateIncome(val).then(() => {
        setIncome(val);
        updateUserIncome(val);
        setIsEditingIncome(false);
      }).catch(console.error);
    } else {
      setIncomeInput(String(income));
      setIsEditingIncome(true);
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    setFormError('');
    if (!newName.trim()) { setFormError('Please enter a name.'); return; }
    const cost = parseFloat(newCost);
    if (isNaN(cost) || cost <= 0) { setFormError('Please enter a valid cost.'); return; }
    setSaving(true);
    try {
      const { data } = await addExpense({ name: newName.trim(), cost, type: 'expense' });
      setExpenses(prev => [data.expense, ...prev]);
      setNewName('');
      setNewCost('');
    } catch (err) {
      setFormError(err.response?.data?.message || 'Failed to add.');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    try {
      await deleteExpense(id);
      setExpenses(prev => prev.filter(e => e._id !== id));
    } catch (err) { console.error(err); }
  };

  const fmt = (n) =>
    `RS ${Number(n).toLocaleString('en-LK', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  return (
    <Page>
      {/* Header Section */}
      <TopRow>
        <AppTitle>Expense Tracker</AppTitle>
        <SignOutBtn onClick={() => { logout(); navigate('/login'); }}>Sign Out</SignOutBtn>
      </TopRow>

      {/* Financial Summary */}
      <CardsRow>
        {/* Income Summary */}
        <SummaryCard $bg="#e8e8e8">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CardText>Income:</CardText>
            {isEditingIncome ? (
              <IncomeInputInline
                type="number"
                value={incomeInput}
                onChange={e => setIncomeInput(e.target.value)}
                autoFocus
                min="0"
              />
            ) : (
              <CardValue>{fmt(income)}</CardValue>
            )}
          </div>
          <EditButton onClick={handleIncomeToggle}>
            {isEditingIncome ? 'Save' : 'Edit'}
          </EditButton>
        </SummaryCard>

        {/* Remaining Balance Summary */}
        <SummaryCard $bg="#d4edda">
          <CardText>Remaining: {fmt(remaining)}</CardText>
        </SummaryCard>

        {/* Total Spent Summary */}
        <SummaryCard $bg="#b8e4f0">
          <CardText>Spent: {fmt(totalSpent)}</CardText>
        </SummaryCard>
      </CardsRow>

      {/* Transaction History Section */}
      <SectionLabel>History</SectionLabel>
      <SearchBar
        type="text"
        placeholder="Type to search ..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <HistoryTable>
        {filtered.length === 0 ? (
          <EmptyMsg>{search ? 'No matching entries.' : 'No expenses yet.'}</EmptyMsg>
        ) : (
          filtered.map(item => (
            <HistoryRow key={item._id}>
              <RowName>{item.name}</RowName>
              <RowRight>
                <CostPill $isIncome={item.type === 'income'}>
                  Rs. {Number(item.cost).toFixed(2)}
                </CostPill>
                <DeleteBtn onClick={() => handleDelete(item._id)} title="Delete">🗑</DeleteBtn>
              </RowRight>
            </HistoryRow>
          ))
        )}
      </HistoryTable>

      {/* Add New Expense Form */}
      <FormTitle>Add Expence</FormTitle>
      <form onSubmit={handleAdd}>
        <FormRow>
          <FormGroup>
            <FormLabel>Name</FormLabel>
            <FormInput
              type="text"
              value={newName}
              onChange={e => setNewName(e.target.value)}
              placeholder="e.g. Shopping"
            />
          </FormGroup>
          <FormGroup>
            <FormLabel>Cost</FormLabel>
            <FormInput
              type="number"
              value={newCost}
              onChange={e => setNewCost(e.target.value)}
              placeholder="0.00"
              min="0"
              step="0.01"
            />
          </FormGroup>
        </FormRow>
        {formError && <ErrorMsg>{formError}</ErrorMsg>}
        <SaveBtn type="submit" disabled={saving}>
          {saving ? 'Saving...' : 'Save'}
        </SaveBtn>
      </form>
    </Page>
  );
};

export default DashboardPage;
