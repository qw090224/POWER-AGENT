import test from 'node:test';
import assert from 'node:assert/strict';
import {
  aggregate,
  allowedActions,
  transition,
  mayRead,
} from '../lib/portal-demo.ts';
test('report aggregation uses capacity weights and converts MWh to kWh for price', () => {
  const r = aggregate([
    {
      energy: 2000,
      capacity: 10,
      amount: 1000000,
      periodHours: 720,
      availableHours: 700,
    },
    {
      energy: 9000,
      capacity: 30,
      amount: 4500000,
      periodHours: 720,
      availableHours: 600,
    },
  ]);
  assert.equal(r.energy, 11000);
  assert.equal(r.amount, 5500000);
  assert.equal(r.hours, 275);
  assert.equal(r.price, 0.5);
  assert.ok(Math.abs(r.utilization - (25000 / 28800) * 100) < 1e-9);
});
test('no reports and zero generation stay finite', () => {
  for (const r of [
    aggregate([]),
    aggregate([
      {
        energy: 0,
        capacity: 10,
        amount: 0,
        periodHours: 720,
        availableHours: 0,
      },
    ]),
  ])
    Object.values(r).forEach((v) => assert.ok(Number.isFinite(v)));
});
test('research lifecycle separates approval, execution and acceptance', () => {
  let r = {
    id: 'a',
    kind: 'workflow',
    owner: 'production',
    title: '光伏预测',
    status: '待研发受理',
    history: [],
  };
  assert.equal(allowedActions(r, 'haitou').length, 0);
  r = transition(r, 'research', '研发中', '受理');
  assert.throws(
    () => transition(r, 'research', '待海投审批', '提交', '', ''),
    /版本/,
  );
  r = transition(r, 'research', '待海投审批', '通过验证', 'v1', 'model.py');
  assert.throws(() => transition(r, 'research', '待环球执行', '自批'), /无权/);
  r = transition(r, 'haitou', '待环球执行', '同意');
  r = transition(r, 'global', '待单位验收', '已登记部署回执');
  assert.equal(allowedActions(r, 'construction').length, 0);
  r = transition(r, 'production', '已闭环', '验收通过');
  assert.equal(r.history.length, 5);
  assert.equal(r.filename, 'model.py');
  assert.equal(allowedActions(r, 'production').length, 0);
});
test('rejection returns to development and audit history retains versions', () => {
  let r = {
    kind: 'workflow',
    owner: 'construction',
    status: '待海投审批',
    version: 'v1',
    filename: 'a.py',
    history: [{ version: 'v1' }],
  };
  r = transition(r, 'haitou', '退回修改', '更正输入字段');
  r = transition(r, 'research', '待海投审批', '已修订', 'v2', 'b.py');
  assert.equal(r.version, 'v2');
  assert.equal(r.history[0].version, 'v1');
  assert.throws(() => transition(r, 'haitou', '待环球执行', ''), /意见/);
});
test('trade requires haitou approval and global execution', () => {
  let r = { kind: 'trade', owner: 'global', status: '交易待审批', history: [] };
  assert.throws(() => transition(r, 'global', '交易待执行', 'test'), /无权/);
  r = transition(r, 'haitou', '交易待执行', '通过');
  r = transition(r, 'global', '交易待复核', '成交回执');
  r = transition(r, 'haitou', '已闭环', '核对完毕');
  assert.equal(r.history.length, 3);
});
test('private knowledge excludes even management and shared scopes require grants', () => {
  const r = {
    kind: 'knowledge',
    owner: 'global',
    visibility: '私人知识库',
    grants: ['haitou'],
  };
  assert.equal(mayRead(r, 'global'), true);
  assert.equal(mayRead(r, 'haitou'), false);
  assert.equal(mayRead({ ...r, visibility: '公用知识库' }, 'haitou'), true);
  assert.equal(mayRead({ ...r, visibility: '公用知识库' }, 'research'), false);
});
test('notification audience is explicit', () => {
  const r = { kind: 'notification', owner: 'global', recipients: ['partner'] };
  assert.equal(mayRead(r, 'partner'), true);
  assert.equal(mayRead(r, 'global'), true);
  assert.equal(mayRead(r, 'production'), false);
});
