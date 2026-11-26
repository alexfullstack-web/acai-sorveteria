import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Candy, Check, ChevronLeft, ChevronRight, Cherry, ClipboardCheck, CupSoda, Droplets, Grape,
  IceCreamCone, Minus, PartyPopper, Plus, RotateCcw, Save, ShoppingBag, Sparkles, Wheat, X,
} from 'lucide-react';
import BuilderPreview from './BuilderPreview.jsx';
import { PhotoPending } from '../ui/Photo.jsx';
import { SectionTitle } from '../ui/Primitives.jsx';
import { menuService } from '../../services/menuService.js';
import { EMPTY_SELECTION } from '../../data/builder.js';
import { describeCustomAcai, priceCustomAcai } from '../../utils/pricing.js';
import { asset, formatBRL } from '../../utils/format.js';
import { useCart } from '../../context/CartContext.jsx';
import { useBuilder } from '../../context/BuilderContext.jsx';

const STEP_ICONS = { size: CupSoda, base: Grape, cremes: IceCreamCone, toppings: Wheat, fruits: Cherry, syrups: Droplets, extras: Candy, review: ClipboardCheck };

export default function AcaiBuilder() {
  const { steps, options } = menuService.getBuilder();
  const { addItem, updateItem } = useCart();
  const builder = useBuilder();

  const [selection, setSelection] = useState(EMPTY_SELECTION);
  const [stepIdx, setStepIdx] = useState(0);
  const [dir, setDir] = useState(1);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  const [editKey, setEditKey] = useState(null);
  const [limitMsg, setLimitMsg] = useState('');
  const [celebrate, setCelebrate] = useState(false);
  const [lastAction, setLastAction] = useState(null);

  // pedidos vindos do cardápio (personalizar) ou do carrinho (editar)
  useEffect(() => {
    const req = builder?.request;
    if (!req) return;
    setSelection({ ...EMPTY_SELECTION, ...(req.selection || {}) });
    setEditKey(req.editKey || null);
    setQty(req.qty || 1);
    setNote(req.note || '');
    setDir(1);
    setStepIdx(req.editKey ? steps.length - 1 : 0);
    builder.consume();
  }, [builder, steps.length]);

  const pricing = useMemo(() => priceCustomAcai(selection, options), [selection, options]);
  const step = steps[stepIdx];
  const canAdvance = step.type !== 'single' || !step.required || Boolean(selection[step.id]);
  const basicsDone = Boolean(selection.size && selection.base);

  const goTo = (i) => {
    if (i > 1 && !basicsDone) {
      setLimitMsg('Escolha o tamanho e a base primeiro.');
      return;
    }
    setLimitMsg('');
    setDir(i > stepIdx ? 1 : -1);
    setStepIdx(i);
  };

  const toggle = (group, id) => {
    const st = steps.find((s) => s.id === group);
    const opt = options[group].find((o) => o.id === id);
    setLimitMsg('');
    const cur = selection[group];
    let next = cur;
    let removed = false;
    if (st.type === 'single') {
      next = cur === id && !st.required ? null : id;
      removed = next === null;
    } else if (cur.includes(id)) {
      next = cur.filter((x) => x !== id);
      removed = true;
    } else if (st.max && cur.length >= st.max) {
      setLimitMsg(`Máximo de ${st.max} opções em ${st.title}. Remova uma para trocar.`);
      return;
    } else {
      next = [...cur, id];
    }
    setSelection((prev) => ({ ...prev, [group]: next }));
    setLastAction({ id: Date.now(), removed, text: removed ? `${opt.name} removido` : `${opt.name} ${st.type === 'single' ? 'selecionado' : 'adicionado'}` });
  };

  const removeItem = (group, id) => {
    const opt = options[group].find((o) => o.id === id);
    setSelection((prev) => ({ ...prev, [group]: Array.isArray(prev[group]) ? prev[group].filter((x) => x !== id) : null }));
    if (opt) setLastAction({ id: Date.now(), removed: true, text: `${opt.name} removido` });
  };

  const reset = () => {
    setSelection(EMPTY_SELECTION);
    setStepIdx(0);
    setQty(1);
    setNote('');
    setEditKey(null);
    setLimitMsg('');
    setLastAction(null);
  };

  const submit = () => {
    if (!pricing.valid) return;
    const size = options.size.find((s) => s.id === selection.size);
    const item = {
      type: 'custom',
      name: `Açaí Montado ${size.name}`,
      variantLabel: '',
      unitPrice: pricing.total,
      qty,
      note: note.trim(),
      details: describeCustomAcai(selection, options),
      selection,
      image: 'img/produtos/copo-acai-logo',
      imageWidth: 900,
    };
    if (editKey) updateItem(editKey, item);
    else addItem(item);
    setCelebrate(true);
    setTimeout(() => {
      setCelebrate(false);
      reset();
    }, 1700);
  };

  const sizeObj = options.size.find((s) => s.id === selection.size);
  const toppingsCount = selection.toppings.length;

  return (
    <section id="monte" className="section builder-section" aria-labelledby="builder-title">
      <div className="container">
        <SectionTitle
          id="builder-title"
          eyebrow="Configurador"
          title={editKey ? 'Editando seu açaí' : 'Monte seu Açaí'}
          text="Escolha cada camada e veja o copo ganhar vida — o preço atualiza na hora."
        />

        <div className="builder">
          {/* PREVIEW */}
          <aside className="builder-preview" aria-label="Pré-visualização do seu açaí">
            <BuilderPreview selection={selection} options={options} lastAction={lastAction} />
            <div className="builder-price">
              <span>Total do copo</span>
              <motion.strong key={pricing.total} initial={{ scale: 1.25, color: '#ffe14d' }} animate={{ scale: 1, color: '#ffffff' }} transition={{ type: 'spring', stiffness: 400, damping: 14 }}>
                {formatBRL(pricing.total)}
              </motion.strong>
              {sizeObj && (
                <small>
                  Acompanhamentos grátis: {Math.min(toppingsCount, sizeObj.freeToppings)}/{sizeObj.freeToppings}
                </small>
              )}
            </div>
            <SelectionChips selection={selection} options={options} onRemove={removeItem} />
          </aside>

          {/* STEPS */}
          <div className="builder-main">
            <ol className="stepper" aria-label="Etapas">
              {steps.map((s, i) => {
                const Icon = STEP_ICONS[s.id] || Sparkles;
                const val = selection[s.id];
                const done = s.type === 'review' ? false : Array.isArray(val) ? val.length > 0 : Boolean(val);
                return (
                  <li key={s.id}>
                    <button
                      className={`step-btn icon-hover ${i === stepIdx ? 'is-current' : ''} ${done ? 'is-done' : ''}`}
                      onClick={() => goTo(i)}
                      aria-current={i === stepIdx ? 'step' : undefined}
                      aria-label={`Etapa ${i + 1}: ${s.title}${done ? ' (escolhido)' : ''}`}
                    >
                      <span className="step-icon">{done ? <Check size={16} strokeWidth={3} /> : <Icon size={16} />}</span>
                      <span className="step-label">{s.title}</span>
                    </button>
                  </li>
                );
              })}
            </ol>
            <div className="step-progress" aria-hidden="true">
              <motion.span animate={{ width: `${((stepIdx + 1) / steps.length) * 100}%` }} />
            </div>

            <div className="step-head">
              <h3>
                <span className="step-num">{stepIdx + 1}</span> {step.subtitle}
              </h3>
              {step.max && <span className="step-rule">até {step.max}</span>}
              {step.id === 'toppings' && sizeObj && <span className="step-rule">{sizeObj.freeToppings} grátis · extra {formatBRL(options.toppings[0].price)}</span>}
            </div>

            <AnimatePresence mode="wait">
              {limitMsg && (
                <motion.p className="builder-alert" role="alert" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  {limitMsg}
                </motion.p>
              )}
            </AnimatePresence>

            <div className="step-body">
              <AnimatePresence mode="wait" custom={dir} initial={false}>
                <motion.div
                  key={step.id}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -40 }}
                  transition={{ duration: 0.28 }}
                >
                  {step.type === 'review' ? (
                    <Review
                      pricing={pricing}
                      qty={qty}
                      setQty={setQty}
                      note={note}
                      setNote={setNote}
                      onSubmit={submit}
                      editing={Boolean(editKey)}
                      onGo={(id) => goTo(steps.findIndex((s) => s.id === id))}
                    />
                  ) : (
                    <div className="option-grid" role={step.type === 'single' ? 'radiogroup' : 'group'} aria-label={step.title}>
                      {options[step.id].map((opt) => {
                        const val = selection[step.id];
                        const selected = Array.isArray(val) ? val.includes(opt.id) : val === opt.id;
                        let priceLabel = opt.price ? `+ ${formatBRL(opt.price)}` : 'Incluso';
                        if (step.id === 'size') priceLabel = formatBRL(opt.price);
                        if (step.id === 'toppings' && sizeObj) {
                          const pos = selected ? val.indexOf(opt.id) : val.length;
                          priceLabel = pos < sizeObj.freeToppings ? 'Grátis' : `+ ${formatBRL(opt.price)}`;
                        }
                        return (
                          <OptionCard
                            key={opt.id}
                            option={opt}
                            selected={selected}
                            priceLabel={priceLabel}
                            single={step.type === 'single'}
                            onClick={() => toggle(step.id, opt.id)}
                          />
                        );
                      })}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="builder-nav">
              <button className="btn btn-ghost" onClick={() => goTo(stepIdx - 1)} disabled={stepIdx === 0}>
                <ChevronLeft size={18} /> Voltar
              </button>
              <button className="btn-link" onClick={reset}>
                <RotateCcw size={16} /> Recomeçar
              </button>
              {stepIdx < steps.length - 1 ? (
                <button className="btn btn-primary" onClick={() => (canAdvance ? goTo(stepIdx + 1) : setLimitMsg(`Escolha uma opção de ${step.title.toLowerCase()} para continuar.`))}>
                  {step.type === 'multi' && !(selection[step.id] || []).length ? 'Pular' : 'Próximo'} <ChevronRight size={18} />
                </button>
              ) : (
                <button className="btn btn-primary" onClick={submit} disabled={!pricing.valid}>
                  {editKey ? <Save size={18} /> : <ShoppingBag size={18} />} {editKey ? 'Salvar' : 'Adicionar'}
                </button>
              )}
            </div>
          </div>

          <AnimatePresence>
            {celebrate && (
              <motion.div className="builder-celebrate" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} role="status">
                <motion.div initial={{ scale: 0.4, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 300, damping: 12 }} className="celebrate-badge">
                  <PartyPopper size={44} />
                </motion.div>
                <strong>{editKey ? 'Açaí atualizado!' : 'Açaí no carrinho!'}</strong>
                <span>Bora montar outro?</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function OptionCard({ option, selected, priceLabel, single, onClick }) {
  return (
    <motion.button
      type="button"
      className={`option-card ${selected ? 'is-selected' : ''}`}
      onClick={onClick}
      role={single ? 'radio' : 'checkbox'}
      aria-checked={selected}
      whileTap={{ scale: 0.95 }}
    >
      <span className="option-photo">
        {option.photo ? (
          <img
            src={asset(option.photo)}
            alt=""
            loading="lazy"
            decoding="async"
            draggable="false"
            className={option.scale ? 'is-cup' : ''}
            style={option.scale ? { transform: `scale(${option.scale})` } : undefined}
          />
        ) : (
          <PhotoPending icon={option.icon} />
        )}
        <AnimatePresence>
          {selected && (
            <motion.span
              className="option-ring"
              initial={{ opacity: 0, scale: 1.25 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          )}
        </AnimatePresence>
        <AnimatePresence>
          {selected && (
            <motion.span className="option-check" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }} transition={{ type: 'spring', stiffness: 600, damping: 18 }}>
              <Check size={16} strokeWidth={3.5} />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
      <span className="option-body">
        <span className="option-name">{option.name}</span>
        {option.desc && <span className="option-desc">{option.desc}</span>}
        <span className={`option-price ${priceLabel === 'Grátis' || priceLabel === 'Incluso' ? 'is-free' : ''}`}>{priceLabel}</span>
      </span>
    </motion.button>
  );
}

function SelectionChips({ selection, options, onRemove }) {
  const chips = [];
  ['cremes', 'toppings', 'fruits', 'syrups', 'extras'].forEach((g) =>
    selection[g].forEach((id) => {
      const o = options[g].find((x) => x.id === id);
      if (o) chips.push({ g, id, name: o.name, photo: o.photo });
    }),
  );
  if (!chips.length) return null;
  return (
    <ul className="selection-chips" aria-label="Ingredientes escolhidos">
      <AnimatePresence>
        {chips.map((c) => (
          <motion.li key={c.g + c.id} layout initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }}>
            {c.photo ? <img src={asset(c.photo)} alt="" /> : <span className="chip-dot" />}
            {c.name}
            <button onClick={() => onRemove(c.g, c.id)} aria-label={`Remover ${c.name}`}>
              <X size={12} />
            </button>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  );
}

function Review({ pricing, qty, setQty, note, setNote, onSubmit, editing, onGo }) {
  if (!pricing.valid) {
    return (
      <div className="review-empty">
        <p>Falta pouco! Escolha o tamanho e a base do seu açaí.</p>
        <button className="btn btn-primary" onClick={() => onGo('size')}>
          Escolher tamanho
        </button>
      </div>
    );
  }
  return (
    <div className="review">
      <ul className="review-lines">
        {pricing.lines.map((l, i) => (
          <li key={i}>
            <span>{l.label}</span>
            <span className={l.free ? 'is-free' : ''}>{l.free ? 'Grátis' : formatBRL(l.price)}</span>
          </li>
        ))}
      </ul>
      <label className="field">
        <span>Observação para este copo (opcional)</span>
        <input value={note} maxLength={140} onChange={(e) => setNote(e.target.value)} placeholder="Ex.: granola separada, pouco leite condensado…" />
      </label>
      <div className="review-foot">
        <div className="qty" aria-label="Quantidade">
          <button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Diminuir quantidade">
            <Minus size={16} />
          </button>
          <span aria-live="polite">{qty}</span>
          <button onClick={() => setQty(Math.min(20, qty + 1))} aria-label="Aumentar quantidade">
            <Plus size={16} />
          </button>
        </div>
        <div className="review-total">
          <span>{qty > 1 ? `${qty} × ${formatBRL(pricing.total)}` : 'Total'}</span>
          <strong>{formatBRL(pricing.total * qty)}</strong>
        </div>
      </div>
      <button className="btn btn-primary btn-lg btn-block" onClick={onSubmit}>
        {editing ? <Save size={20} /> : <ShoppingBag size={20} />} {editing ? 'Salvar alterações' : 'Adicionar ao carrinho'}
      </button>
    </div>
  );
}
