import { useEffect, useMemo, useState } from 'react'
import { GitBranch, Plus, Search, Trash2, RotateCcw, Save, FolderOpen, Trash } from 'lucide-react'
import { deleteVisualization, getSavedVisualizations, saveVisualization, SavedVisualization } from './api'
type Node = { v:number; l:Node|null; r:Node|null }
function add(root:Node|null,v:number):Node { if(!root)return {v,l:null,r:null}; if(v<root.v)root.l=add(root.l,v); else if(v>root.v)root.r=add(root.r,v); return root }
function buildBalanced(values:number[]):Node|null {
 const sorted=[...new Set(values)].sort((a,b)=>a-b)
 const build=(start:number,end:number):Node|null=>{
  if(start>=end)return null
  const middle=Math.floor((start+end)/2),node:Node={v:sorted[middle],l:null,r:null}
  node.l=build(start,middle);node.r=build(middle+1,end)
  return node
 }
 return build(0,sorted.length)
}
function del(root:Node|null,v:number):Node|null { if(!root)return null; if(v<root.v)root.l=del(root.l,v); else if(v>root.v)root.r=del(root.r,v); else { if(!root.l)return root.r; if(!root.r)return root.l; let s=root.r;while(s.l)s=s.l;root.v=s.v;root.r=del(root.r,s.v) } return root }
function vals(n:Node|null):number[]{return n?[...vals(n.l),n.v,...vals(n.r)]:[]}
function walk(n:Node|null,mode:string):number[]{if(!n)return[];if(mode==='Inorder')return [...walk(n.l,mode),n.v,...walk(n.r,mode)];if(mode==='Preorder')return[n.v,...walk(n.l,mode),...walk(n.r,mode)];if(mode==='Postorder')return[...walk(n.l,mode),...walk(n.r,mode),n.v];const out:number[]=[],q=[n];while(q.length){const x=q.shift()!;out.push(x.v);if(x.l)q.push(x.l);if(x.r)q.push(x.r)}return out}
function layout(root:Node|null):{nodes:{v:number;x:number;y:number}[];width:number;height:number}{
 if(!root)return {nodes:[],width:600,height:250}
 const horizontalGap=64,levelGap=76,positions=new Map<Node,{x:number;depth:number}>(),ordered:Node[]=[]
 let maxDepth=0
 const assign=(node:Node|null,depth:number)=>{
  if(!node)return
  maxDepth=Math.max(maxDepth,depth)
  assign(node.l,depth+1)
  positions.set(node,{x:40+ordered.length*horizontalGap,depth})
  ordered.push(node)
  assign(node.r,depth+1)
 }
 assign(root,0)
 const width=Math.max(600,ordered.length*horizontalGap+16),height=Math.max(250,58+maxDepth*levelGap)
 const nodes=ordered.map(node=>({v:node.v,x:positions.get(node)!.x,y:30+positions.get(node)!.depth*levelGap}))
 return {nodes,width,height}
}
export default function TreeVisualizer(){
 const [items,setItems]=useState([50,30,70,20,40,60,80]),[saved,setSaved]=useState<SavedVisualization[]>([]),[dbMsg,setDbMsg]=useState(''),[value,setValue]=useState('25'),[target,setTarget]=useState('40'),[msg,setMsg]=useState('Insert, search, delete, or run a traversal.'),[highlight,setHighlight]=useState<number[]>([]),[order,setOrder]=useState<number[]>([]),[idx,setIdx]=useState(0)
 console.log('saved', saved);
 
 useEffect(()=>{getSavedVisualizations('tree').then(setSaved).catch(()=>setDbMsg('Database unavailable: start Laravel and configure MySQL.'))},[])
 const refreshSaved=async()=>{try{setSaved(await getSavedVisualizations('tree'))}catch{setDbMsg('Could not load saved trees. Check the Laravel API and database.')}}
 const saveTree=async()=>{const name=window.prompt('Name this tree:',`Tree ${new Date().toLocaleString()}`);if(!name?.trim())return;try{await saveVisualization({type:'tree',name:name.trim(),data:{items}});setDbMsg('Tree saved to the database.');await refreshSaved()}catch(e){setDbMsg(e instanceof Error?e.message:'Could not save tree.')}}

 const loadTree=(item:SavedVisualization)=>{const list=item.data.items;if(Array.isArray(list)&&list.every(v=>typeof v==='number')){setItems(list as number[]);setHighlight([]);setOrder([]);setMsg(`Loaded saved tree: ${item.name}`);setDbMsg('')}else setDbMsg('This saved tree has an invalid data format.')}
 
 const removeSaved=async(id:number)=>{try{await deleteVisualization(id);await refreshSaved();setDbMsg('Saved tree deleted.')}catch(e){setDbMsg(e instanceof Error?e.message:'Could not delete saved tree.')}}
 const root=useMemo(()=>buildBalanced(items),[items]), treeLayout=useMemo(()=>layout(root),[root]), nodes=treeLayout.nodes;const map=new Map(nodes.map(n=>[n.v,n]));const edges:{a:number;b:number}[]=[];const collect=(n:Node|null)=>{if(!n)return;if(n.l)edges.push({a:n.v,b:n.l.v});if(n.r)edges.push({a:n.v,b:n.r.v});collect(n.l);collect(n.r)};collect(root)
 const insert=()=>{const v=Number(value);if(value.trim()===''||!Number.isFinite(v))return setMsg('Enter a valid number.');if(items.includes(v))return setMsg('That value already exists.');setItems(a=>[...a,v]);setHighlight([v]);setMsg(`Inserted ${v} into the BST.`)}
 const remove=()=>{const v=Number(value);if(!items.includes(v))return setMsg(`${v} is not in the tree.`);setItems(vals(del(items.reduce((r,x)=>add(r,x),null as Node|null),v)));setHighlight([]);setMsg(`Deleted ${v}.`)}
 const search=()=>{const v=Number(target);let n=root;const path:number[]=[];while(n){path.push(n.v);if(n.v===v){setHighlight(path);setMsg(`Found ${v}. Search path: ${path.join(' → ')}.`);return}n=v<n.v?n.l:n.r}setHighlight(path);setMsg(`Not found. Checked: ${path.join(' → ')||'no nodes'}.`)}
 const run=(m:string)=>{const o=walk(root,m);setOrder(o);setIdx(0);setHighlight(o.length?[o[0]]:[]);setMsg(`${m}: ${o.join(' → ')}`)}
 return <div className="tree-tool"><div className="tool-title"><div><span className="panel-kicker"><GitBranch size={15}/> TREE VISUALIZER</span><h3>Binary Search Tree</h3></div><span className="complexity-tag">Average search O(log n)</span></div><p className="description">Smaller values go left; larger values go right. Try the operations below.</p>
 <div className="graph-control-block"><div className="button-row"><button className="primary-button" onClick={saveTree}><Save size={15}/>Save tree to database</button><button className="secondary-button" onClick={refreshSaved}><FolderOpen size={15}/>Refresh saved trees</button></div>{dbMsg&&<p className="description">{dbMsg}</p>}{saved.length>0&&<div className="button-row">{saved.map(item=><span className="saved-item" key={item.id}><button className="secondary-button" onClick={()=>loadTree(item)}>{item.name}</button><button className="icon-button" title="Delete saved tree" onClick={()=>removeSaved(item.id)}><Trash size={14}/></button></span>)}</div>}</div>
 <label className="field-label">INSERT / DELETE VALUE</label><div className="input-row"><input type="number" value={value} onChange={e=>setValue(e.target.value)}/><button className="primary-button" onClick={insert}><Plus size={15}/>Insert</button><button className="secondary-button" onClick={remove}><Trash2 size={15}/>Delete</button></div>
 <label className="field-label search-label">SEARCH VALUE</label><div className="input-row"><input type="number" value={target} onChange={e=>setTarget(e.target.value)}/><button className="secondary-button" onClick={search}><Search size={15}/>Search</button><button className="icon-button" title="Reset" onClick={()=>{setItems([50,30,70,20,40,60,80]);setHighlight([]);setOrder([]);setMsg('Tree reset.')}}><RotateCcw size={16}/></button></div>
 <div className="button-row traversal-buttons">{['Inorder','Preorder','Postorder','Level order'].map(m=><button className="secondary-button" key={m} onClick={()=>run(m)}>{m}</button>)}</div>
 <div className="tree-canvas"><svg viewBox={`0 0 ${treeLayout.width} ${treeLayout.height}`} style={{width:'100%',minWidth:0,height:'auto',maxHeight:'none'}} role="img" aria-label="Binary search tree">{edges.map(e=>{const a=map.get(e.a)!,b=map.get(e.b)!;return <line key={`${e.a}-${e.b}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#77839a" strokeWidth="2"/>})}{nodes.map(n=><g key={n.v}><circle cx={n.x} cy={n.y} r="17" fill={highlight.includes(n.v)?'#15966a':'#635bce'} stroke={highlight.includes(n.v)?'#8ef0c4':'#aaa3ff'} strokeWidth="2"/><text x={n.x} y={n.y+4} fill="white" fontSize="12" fontWeight="600" textAnchor="middle">{n.v}</text></g>)}</svg></div>
 {order.length>0&&<div className="traversal-player"><strong>Traversal steps</strong><span>{order.map((v,i)=><button key={`${v}-${i}`} className={i===idx?'step-chip current':'step-chip'} onClick={()=>{setIdx(i);setHighlight([v])}}>{v}</button>)}</span><div className="button-row"><button className="secondary-button" disabled={idx===0} onClick={()=>{setIdx(i=>i-1);setHighlight([order[idx-1]])}}>Previous</button><button className="primary-button" disabled={idx>=order.length-1} onClick={()=>{setIdx(i=>i+1);setHighlight([order[idx+1]])}}>Next</button></div></div>}
 <div className="step-message"><span className="message-icon"><GitBranch size={17}/></span><div><strong>Operation result</strong><p>{msg}</p></div></div><div className="tree-footer"><span>Nodes: {items.length}</span><span>Space: O(n)</span></div></div>
}
