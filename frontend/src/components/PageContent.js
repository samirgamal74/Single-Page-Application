
function PageContent({ title, children }) {
  return (
    <div className='content' style={{paddingBottom:'10px'}}>
      <h1>{title}</h1>
      {children}
    </div>
  );
}

export default PageContent;