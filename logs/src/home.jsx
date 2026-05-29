import{Link} from 'react-router-dom';
function Home(){
    return(
        <div style={{fontFamily:'Arial, sans-serif'}}>
            {/*Hero Section*/}
            <header style={{
                background:'linear-gradient(135deg, #7de1e4 0%, #3c2a98 100%)',
                color:'white',
                padding: '80px 20px',
                textAlign: 'center'
            }}>
                <h1 style={{fontSize: '48px', marginBotton: '20px'}}>
                    Pride Investment Hardware
                    </h1>
                    <p style ={{fontSize:'20px',marginBottom:'30px',maxWidth:'600px',margin:'0 auto 30px'}}>
                        Your trusted source for quality and affordable hardware, tools, car parts, oil, furniture and building materials.
                        Building strength, delivering pride.
                        </p>
                        <div>
                           < Link to ="/login" style={{
                                padding: '12px 30px',
                                backgroundColor:'white',
                                color:'#667eea',
                                textDecoration: 'none',
                                borderRadius:'6px',
                                fontWeight:'bold',
                                marginRight:'15px'
                            }}>
                                Get Started
                                </Link>
                                <Link to="/register" style={{
                                    padding:'12px 30px',
                                    backgroundColor: 'transparent',
                                    color:'white',
                                    textDecoration:'none',
                                    borderRadius: '6px',
                                    border: '2px solid white',
                                    fontWeight:'bold'
                                }}>
                                     SignIn
                                    </Link>
                                    </div>
                                    </header>
                                    {/*Features Section */}
            <section style={{padding: '60px 20px',maxWidth:'1000px',margin:'0 auto'}}>
                <h2 style={{textAlign:'center',fontSize:'36px',marginBottom:'50px'}}>
                    Why Choose Us
                    </h2>
                    <div style={{display:'grid',gridTemplateComlumns:'repeat(auto-fit, minmax(250px, 1fr))',gap: '30px'}}>
                        <div style={{textAlign:'center',padding:'20px'}}>
                            <h3>Quality Products</h3>
                            <p>Top-grade hardware and tools from trusted brands.</p>
                            </div>
                            <div style={{textAlign:'center', padding:'20px'}}>
                                <h3>Fast Delivery</h3>
                                <p>Get your materials delivered right to your site.</p>
                                </div>
                                <div style={{textAlign:'center',padding:'20px'}}>
                                    <h3>Expert Support</h3>
                                    <p>Our team helps you find exactly what you need.</p>
                                    </div>
                                    </div>
                                    </section>
                                    {/*Footer*/}
                                    <footer style ={{backgroundColor:'#333', color:'white',textAlign:'center',padding:'30px 20px'}}>
                                        <p>&copy; 2026 Pride Investment Hardware. All rights reserved. </p>
                                        </footer>
                                        </div>
    );
}
export default Home;